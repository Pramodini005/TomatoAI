from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Request, status
from sqlalchemy.ext.asyncio import AsyncSession
from typing import List
import time
from datetime import datetime, timezone
import uuid

from app.database import get_db
from app.models.prediction import Prediction as PredictionModel
from app.models.user import User
from app.schemas.prediction import PredictionResponse, WeatherRiskRequest
from app.services.ml_service import ml_service
from app.services.image_service import process_image, prepare_for_inference
from app.services.disease_service import get_disease_info, get_farmer_advisory
from app.utils.severity import calculate_severity_and_health
from app.utils.gradcam import generate_saliency_map_ann, save_heatmap
from app.middleware.auth import get_current_user
from app.middleware.rate_limiter import limiter
from app.config import settings

router = APIRouter(prefix="/api/predict", tags=["Prediction"])

async def get_optional_user(request: Request, db: AsyncSession = Depends(get_db)):
    auth_header = request.headers.get("Authorization")
    if not auth_header:
        return None
    try:
        token = auth_header.split(" ")[1]
        user = await get_current_user(token, db)
        return user
    except:
        return None

@router.post("", response_model=PredictionResponse)
@limiter.limit(f"{settings.RATE_LIMIT_PER_MINUTE}/minute")
async def predict_image(
    request: Request,
    file: UploadFile = File(...),
    db: AsyncSession = Depends(get_db),
    current_user: User | None = Depends(get_optional_user)
):
    if file.content_type not in ["image/jpeg", "image/png", "image/webp"]:
        raise HTTPException(status_code=400, detail="Invalid file type. Only JPG, PNG, WEBP allowed.")
        
    start_time = time.time()
    
    # Read file
    contents = await file.read()
    if len(contents) > settings.MAX_FILE_SIZE_MB * 1024 * 1024:
        raise HTTPException(status_code=413, detail="File too large.")
        
    try:
        img_array = process_image(contents)
        batched_img = prepare_for_inference(img_array)
        
        # Inference
        ml_result = ml_service.predict(batched_img)
        
        # Saliency map
        class_idx = list(ml_result["probability_distribution"].keys()).index(ml_result["disease"])
        heatmap_array = generate_saliency_map_ann(ml_service.model, batched_img, class_idx)
        heatmap_url = save_heatmap(heatmap_array, img_array)
        
        # Advisory and Info
        severity_info, health_score = calculate_severity_and_health(ml_result["disease"], ml_result["confidence"])
        disease_info = get_disease_info(ml_result["disease"])
        advisory = get_farmer_advisory(ml_result["disease"], severity_info["level"])
        
        proc_time_ms = int((time.time() - start_time) * 1000)
        
        # Construct response
        response = PredictionResponse(
            prediction_id=str(uuid.uuid4()),
            disease=ml_result["disease"].replace("_", " "),
            scientific_name=disease_info["cause"].split(" ")[0],
            confidence=ml_result["confidence"],
            severity=severity_info,
            health_score=health_score,
            top3=ml_result["top3"],
            probability_distribution=ml_result["probability_distribution"],
            heatmap_url=heatmap_url,
            disease_info=disease_info,
            farmer_advisory=advisory,
            processing_time_ms=proc_time_ms,
            timestamp=datetime.now(timezone.utc)
        )
        
        # Save to DB if logged in
        if current_user:
            db_pred = PredictionModel(
                id=response.prediction_id,
                user_id=current_user.id,
                disease=response.disease,
                confidence=response.confidence,
                severity_level=response.severity.level,
                severity_score=response.severity.score,
                health_score=response.health_score,
                top3_predictions=[t.model_dump() for t in response.top3],
                heatmap_path=heatmap_url,
                processing_time_ms=response.processing_time_ms
            )
            db.add(db_pred)
            await db.commit()
            
        return response
    except Exception as e:
        import traceback
        err_msg = traceback.format_exc()
        raise HTTPException(status_code=500, detail=str(err_msg))

@router.post("/batch", response_model=List[PredictionResponse])
@limiter.limit(f"{settings.RATE_LIMIT_PER_MINUTE}/minute")
async def predict_batch(
    request: Request,
    files: List[UploadFile] = File(...),
    db: AsyncSession = Depends(get_db),
    current_user: User | None = Depends(get_optional_user)
):
    results = []
    for file in files:
        # Mocking individual calls, ideally this should be batched at TF level for performance
        try:
            res = await predict_image(request, file, db, current_user)
            results.append(res)
        except Exception:
            pass
    return results

@router.post("/weather-risk")
async def weather_risk(data: WeatherRiskRequest):
    risk_level = "Low"
    message = "Weather conditions are optimal."
    
    # High Risk Conditions
    if data.humidity > 80 and data.temperature > 25:
        risk_level = "High"
        message = "High risk of fungal diseases like Late Blight and Leaf Mold due to high humidity and temperature."
    elif data.temperature > 35 and data.humidity < 40:
        risk_level = "High"
        message = "High risk of Spider Mites due to hot and dry conditions. Heat stress likely."
    elif data.rainfall > 100:
        risk_level = "High"
        message = "High risk of Bacterial Spot and root rot due to excessive rainfall."
        
    # Moderate Risk Conditions
    elif data.humidity > 70 or data.rainfall > 50:
        risk_level = "Moderate"
        message = "Moderate risk of fungal diseases. Monitor closely for symptoms."
    elif data.temperature > 30:
        risk_level = "Moderate"
        message = "Moderate risk of heat stress. Ensure adequate irrigation."
    elif data.temperature < 10:
        risk_level = "Moderate"
        message = "Moderate risk of cold damage. Growth may be stunted."
        
    return {"risk_level": risk_level, "message": message}
