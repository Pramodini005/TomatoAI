from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from sqlalchemy import desc
from typing import List, Optional

from app.database import get_db
from app.models.prediction import Prediction as PredictionModel
from app.models.user import User
from app.middleware.auth import get_current_active_user

router = APIRouter(prefix="/api/history", tags=["History"])

@router.get("")
async def get_history(
    disease: Optional[str] = None,
    severity: Optional[str] = None,
    limit: int = Query(10, le=100),
    offset: int = 0,
    db: AsyncSession = Depends(get_db),
    current_user: User = Depends(get_current_active_user)
):
    query = select(PredictionModel).where(PredictionModel.user_id == current_user.id)
    
    if disease:
        query = query.where(PredictionModel.disease == disease)
    if severity:
        query = query.where(PredictionModel.severity_level == severity)
        
    query = query.order_by(desc(PredictionModel.created_at)).offset(offset).limit(limit)
    result = await db.execute(query)
    predictions = result.scalars().all()
    
    # Also get total count
    # In a real scenario, use func.count
    
    return predictions

@router.get("/{id}")
async def get_history_by_id(id: str, db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_active_user)):
    result = await db.execute(select(PredictionModel).where(PredictionModel.id == id, PredictionModel.user_id == current_user.id))
    prediction = result.scalars().first()
    if not prediction:
        raise HTTPException(status_code=404, detail="Prediction not found")
    return prediction

@router.delete("/{id}")
async def delete_history(id: str, db: AsyncSession = Depends(get_db), current_user: User = Depends(get_current_active_user)):
    result = await db.execute(select(PredictionModel).where(PredictionModel.id == id, PredictionModel.user_id == current_user.id))
    prediction = result.scalars().first()
    if not prediction:
        raise HTTPException(status_code=404, detail="Prediction not found")
        
    await db.delete(prediction)
    await db.commit()
    return {"message": "Deleted successfully"}
