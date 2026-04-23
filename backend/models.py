from sqlalchemy import Column, Integer, String, Float, DateTime, JSON
from database import Base
import datetime

class DetectionHistory(Base):
    __tablename__ = "detection_history"

    id = Column(Integer, primary_key=True, index=True)
    filename = Column(String, index=True)
    result = Column(String)  # FAKE or REAL
    confidence = Column(Float)
    face_tampering_score = Column(Float)
    details = Column(JSON, nullable=True) # Full inference details
    timestamp = Column(DateTime, default=datetime.datetime.utcnow)
