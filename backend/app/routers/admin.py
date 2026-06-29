from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.future import select
from typing import List

from app.database import get_db
from app.models.user import User
from app.schemas.user import UserOut
from app.middleware.auth import get_current_admin_user

router = APIRouter(prefix="/api/admin", tags=["Admin"])

@router.get("/users", response_model=List[UserOut])
async def get_users(db: AsyncSession = Depends(get_db), current_admin: User = Depends(get_current_admin_user)):
    result = await db.execute(select(User))
    users = result.scalars().all()
    return users

@router.delete("/users/{id}")
async def delete_user(id: int, db: AsyncSession = Depends(get_db), current_admin: User = Depends(get_current_admin_user)):
    if id == current_admin.id:
        raise HTTPException(status_code=400, detail="Cannot delete yourself")
        
    result = await db.execute(select(User).where(User.id == id))
    user = result.scalars().first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
        
    await db.delete(user)
    await db.commit()
    return {"message": "User deleted successfully"}

@router.get("/logs")
async def get_system_logs(current_admin: User = Depends(get_current_admin_user)):
    # In a real system, this would read from a log file or elasticsearch
    return [
        {"timestamp": "2025-08-01T10:30:00Z", "level": "INFO", "message": "System started successfully"},
        {"timestamp": "2025-08-01T10:35:00Z", "level": "WARNING", "message": "High memory usage detected"},
    ]

@router.get("/dataset-stats")
async def get_dataset_stats(current_admin: User = Depends(get_current_admin_user)):
    return [
        {"class_name": "Tomato_healthy", "count": 1591},
        {"class_name": "Tomato_Early_Blight", "count": 1000},
        {"class_name": "Tomato_Late_Blight", "count": 1909},
        {"class_name": "Tomato_Leaf_Mold", "count": 952},
        {"class_name": "Tomato_Septoria_Leaf_Spot", "count": 1771},
        {"class_name": "Tomato_Spider_Mites_Two_Spotted_Spider_Mite", "count": 1676},
        {"class_name": "Tomato_Target_Spot", "count": 1404},
        {"class_name": "Tomato_Tomato_Yellow_Leaf_Curl_Virus", "count": 5357},
        {"class_name": "Tomato_Tomato_mosaic_virus", "count": 373},
        {"class_name": "Tomato_Bacterial_Spot", "count": 2127}
    ]
