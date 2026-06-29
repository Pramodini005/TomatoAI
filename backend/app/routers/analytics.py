from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import func
import datetime

from app.database import get_db
from app.models.prediction import Prediction as PredictionModel
from app.models.user import User
from app.middleware.auth import get_current_active_user

router = APIRouter(prefix="/api/analytics", tags=["Analytics"])

@router.get("/summary")
async def get_summary(db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_active_user)):
    # Total predictions
    result = await db.execute(select(func.count(PredictionModel.id)).where(PredictionModel.user_id == current_user.id))
    total_predictions = result.scalar()
    
    # Healthy vs Diseased
    result = await db.execute(
        select(func.count(PredictionModel.id))
        .where(PredictionModel.user_id == current_user.id)
        .where(PredictionModel.disease == "Tomato healthy")
    )
    healthy_count = result.scalar()
    diseased_count = total_predictions - healthy_count
    
    # Average confidence
    result = await db.execute(
        select(func.avg(PredictionModel.confidence)).where(PredictionModel.user_id == current_user.id)
    )
    avg_conf = result.scalar() or 0
    
    return {
        "total_predictions": total_predictions,
        "healthy_plants": healthy_count,
        "diseases_found": diseased_count,
        "avg_confidence": avg_conf
    }

@router.get("/trends")
async def get_trends(period: str = "30d", db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_active_user)):
    # Mocking trend data for simplicity
    # In reality, this would group by date and count
    return {
        "labels": ["Day 1", "Day 2", "Day 3", "Day 4", "Day 5"],
        "data": [12, 19, 3, 5, 2]
    }

@router.get("/disease-breakdown")
async def get_disease_breakdown(db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_active_user)):
    query = (
        select(PredictionModel.disease, func.count(PredictionModel.id))
        .where(PredictionModel.user_id == current_user.id)
        .group_by(PredictionModel.disease)
    )
    result = await db.execute(query)
    data = result.all()
    
    return [{"disease": row[0], "count": row[1]} for row in data]

@router.get("/model-stats")
async def get_model_stats():
    return {
        "architecture": "ANN (4 Hidden Layers)",
        "total_parameters": 12629610,
        "training_date": "2025-08-01",
        "version": "1.0",
        "metrics": {
            "accuracy": 0.952,
            "precision": 0.941,
            "recall": 0.955,
            "f1_score": 0.948
        }
    }
