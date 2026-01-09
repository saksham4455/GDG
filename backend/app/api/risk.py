from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.user import User, RiskScore
from app.api.auth import get_current_user
from typing import List
from pydantic import BaseModel
from datetime import datetime

router = APIRouter()

class RiskResponse(BaseModel):
    score: float
    level: str
    timestamp: datetime
    
    class Config:
        from_attributes = True

@router.get("/current", response_model=RiskResponse)
def get_current_risk(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Get latest risk score
    latest_risk = db.query(RiskScore).filter(
        RiskScore.user_id == current_user.id
    ).order_by(RiskScore.timestamp.desc()).first()
    
    if not latest_risk:
        # Default if no data
        return {
            "score": 0,
            "level": "GREEN",
            "timestamp": datetime.now()
        }
        
    return latest_risk

@router.get("/history", response_model=List[RiskResponse])
def get_risk_history(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    history = db.query(RiskScore).filter(
        RiskScore.user_id == current_user.id
    ).order_by(RiskScore.timestamp.desc()).limit(30).all()
    
    return history
