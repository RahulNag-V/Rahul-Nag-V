import os
import shutil
import uuid
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, BackgroundTasks
from sqlalchemy.orm import Session
from backend.database.database import get_db
from backend.config.settings import settings
from backend.services.analysis_service import AnalysisService
from backend.schemas.analysis import AnalysisUploadResponse
from backend.database.repositories.session_repository import SessionRepository
from backend.api.auth import get_current_user

router = APIRouter(prefix="/api/analyze", tags=["Analyze"])

@router.post("", response_model=AnalysisUploadResponse)
def analyze_pcap(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    clerk_user_id: str = Depends(get_current_user)
):
    if not file.filename.endswith((".pcap", ".pcapng")):
        raise HTTPException(status_code=400, detail="Only .pcap or .pcapng files are supported")
        
    # Check file size
    file.file.seek(0, 2)
    file_size = file.file.tell()
    file.file.seek(0)
    
    if file_size > settings.MAX_UPLOAD_SIZE:
        raise HTTPException(status_code=400, detail=f"File exceeds maximum size of {settings.MAX_UPLOAD_SIZE} bytes")
        
    # Generate safe server-side filename
    safe_filename = f"{uuid.uuid4().hex}{os.path.splitext(file.filename)[1]}"
    temp_path = os.path.join(settings.UPLOAD_DIR, safe_filename)
    
    # Save file to disk
    with open(temp_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
        
    # We create the session synchronously so we can return its ID
    session_repo = SessionRepository(db, clerk_user_id)
    session = session_repo.create(filename=file.filename)
    # Session defaults to PROCESSING
    
    # Process asynchronously
    background_tasks.add_task(run_analysis_background, temp_path, session.id)
    
    return {
        "analysis_id": session.id,
        "status": "PROCESSING",
        "filename": file.filename,
        "total_flows": 0,
        "normal_flows": 0,
        "anomalous_flows": 0,
        "alert_count": 0
    }

def run_analysis_background(pcap_path: str, session_id: int):
    # Need to import SessionLocal to get a fresh DB session for the background thread
    from backend.database.database import SessionLocal
    db = SessionLocal()
    try:
        service = AnalysisService(db)
        service.run_pipeline(pcap_path, session_id)
    finally:
        db.close()
