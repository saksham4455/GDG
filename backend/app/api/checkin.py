from fastapi import APIRouter, Depends, UploadFile, File, Form, HTTPException
from sqlalchemy.orm import Session
from app.db.database import get_db
from app.models.user import User, CheckIn, RiskScore
from app.api.auth import get_current_user
from app.services.ml_service import ml_service
import shutil
import os
from datetime import datetime

router = APIRouter()

@router.post("/text")
def create_text_checkin(
    content: str = Form(...), 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    # 1. Run ML Analysis
    analysis = ml_service.analyze_text(content)
    
    # 2. DRI Calculation (simplified for this endpoint, real DRI aggregates history)
    # We store the raw score for now.
    
    checkin = CheckIn(
        user_id=current_user.id,
        content=content,
        type="text",
        sentiment_score=analysis["normalized_score"],
        stress_score=0.0 # No voice stress in text
    )
    db.add(checkin)
    
    # Update latest risk score
    dri_value = ml_service.calculate_dri(
        sentiment_score=analysis["normalized_score"],
        voice_stress=100.0, # Neutral assumption
        history=[] 
    )
    
    risk = RiskScore(
        user_id=current_user.id,
        score=dri_value,
        level="GREEN" if dri_value < 30 else "YELLOW" if dri_value < 55 else "RED"
    )
    db.add(risk)
    db.commit()
    
    return {"status": "success", "analysis": analysis, "dri": dri_value}

@router.post("/voice")
async def create_voice_checkin(
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    # Save file locally
    upload_dir = "uploads"
    os.makedirs(upload_dir, exist_ok=True)
    file_path = f"{upload_dir}/{datetime.now().timestamp()}_{file.filename}"
    
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    # Run ML Analysis
    voice_result = ml_service.analyze_voice(file_path)
    
    # Calculate scores
    text_analysis = ml_service.analyze_text(voice_result["transcription"])
    pitch_variance = voice_result["features"].get("pitch_variance", 0)
    
    checkin = CheckIn(
        user_id=current_user.id,
        content=voice_result["transcription"],
        audio_path=file_path,
        type="voice",
        sentiment_score=text_analysis["normalized_score"],
        stress_score=pitch_variance # Raw variance as proxy for now
    )
    db.add(checkin)
    
    # Update DRI
    dri_value = ml_service.calculate_dri(
        sentiment_score=text_analysis["normalized_score"],
        voice_stress=pitch_variance,
        history=[]
    )
    
    risk = RiskScore(
        user_id=current_user.id,
        score=dri_value,
        level="GREEN" if dri_value < 30 else "YELLOW" if dri_value < 55 else "RED"
    )
    db.add(risk)
    db.commit()
    
    return {
        "status": "success", 
        "transcription": voice_result["transcription"],
        "dri": dri_value
    }
