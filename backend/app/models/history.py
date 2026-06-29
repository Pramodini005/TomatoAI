# history.py can be used to track specific history events, but in this architecture, 
# predictions table effectively serves as the history. 
# We'll create a model for History logs if needed, for example, user activity logs.

from sqlalchemy import Column, Integer, String, DateTime, ForeignKey
from sqlalchemy.sql import func
from sqlalchemy.orm import relationship
from app.database import Base

class UserActivity(Base):
    """
    SQLAlchemy model for tracking user activities (like logins, searches).
    """
    __tablename__ = "user_activities"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    action = Column(String, nullable=False)
    details = Column(String, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    user = relationship("User", backref="activities")
