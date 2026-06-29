from fastapi import APIRouter, Depends, Query, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select

from app.database import get_db
from app.models.prediction import Prediction
from app.models.user import User
from app.middleware.auth import get_current_active_user
from app.services.report_service import generate_csv_report

router = APIRouter(prefix="/api/reports", tags=["Reports"])

@router.get("/export")
async def export_report(
    format: str = Query(..., description="Format to export: pdf|csv|xlsx"),
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    result = await db.execute(select(Prediction).where(Prediction.user_id == current_user.id))
    predictions = result.scalars().all()
    
    if format == "csv":
        return generate_csv_report(predictions)
    elif format in ["pdf", "xlsx"]:
        raise HTTPException(status_code=501, detail=f"Export to {format.upper()} is not fully implemented yet. Please use CSV.")
    else:
        raise HTTPException(status_code=400, detail="Invalid format requested.")
