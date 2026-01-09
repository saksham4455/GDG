from sqlalchemy import Boolean, Column, Integer, String, DateTime, ForeignKey, Text, Float
from sqlalchemy.orm import relationship
from datetime import datetime
from app.db.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    hashed_password = Column(String)
    full_name = Column(String, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    
    # Consent
    consent_text_analysis = Column(Boolean, default=False)
    consent_voice_analysis = Column(Boolean, default=False)
    consent_trend_tracking = Column(Boolean, default=False)

    checkins = relationship("CheckIn", back_populates="owner")
    risks = relationship("RiskScore", back_populates="owner")

class CheckIn(Base):
    __tablename__ = "checkins"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    content = Column(Text, nullable=True)  # For text check-ins
    audio_path = Column(String, nullable=True) # For voice check-ins
    timestamp = Column(DateTime, default=datetime.utcnow)
    type = Column(String) # "text" or "voice"
    
    # Analysis Storage (JSON serialized or separate columns)
    sentiment_score = Column(Float, nullable=True)
    stress_score = Column(Float, nullable=True)
    
    owner = relationship("User", back_populates="checkins")

class RiskScore(Base):
    __tablename__ = "risk_scores"
    
    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"))
    score = Column(Float)
    level = Column(String) # GREEN, YELLOW, ORANGE, RED
    timestamp = Column(DateTime, default=datetime.utcnow)
    
    owner = relationship("User", back_populates="risks")
