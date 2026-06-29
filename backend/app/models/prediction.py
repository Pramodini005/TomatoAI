from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey, JSON
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.database import Base
import uuid

class Prediction(Base):
    """
    SQLAlchemy model for storing prediction results.
    """
    __tablename__ = "predictions"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()), index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=True) # Nullable for anonymous predictions
    disease = Column(String, index=True, nullable=False)
    confidence = Column(Float, nullable=False)
    severity_level = Column(String, nullable=False)
    severity_score = Column(Integer, nullable=False)
    health_score = Column(Integer, nullable=False)
    top3_predictions = Column(JSON, nullable=False)
    image_path = Column(String, nullable=True) # Path to the uploaded image
    heatmap_path = Column(String, nullable=True) # Path to the generated heatmap
    processing_time_ms = Column(Integer, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", backref="predictions")
