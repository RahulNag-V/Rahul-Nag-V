from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.database.database import get_db
from backend.services.statistics_service import StatisticsService
from backend.schemas.dashboard import DashboardStatsResponse
from backend.api.auth import get_current_user
from backend.config.settings import settings
import os
import glob
from typing import Optional

router = APIRouter(prefix="/api/dashboard", tags=["Dashboard"])

@router.get("", response_model=DashboardStatsResponse)
def get_dashboard_stats(
    analysis_session_id: Optional[int] = None, 
    db: Session = Depends(get_db),
    clerk_user_id: str = Depends(get_current_user)
):
    service = StatisticsService(db, clerk_user_id)
    return service.get_dashboard_stats(analysis_session_id=analysis_session_id)

@router.delete("/clear")
def clear_system_data(
    db: Session = Depends(get_db),
    clerk_user_id: str = Depends(get_current_user)
):
    from backend.database.models import AnalysisSession, TrafficRecord, SecurityAlert
    sessions = db.query(AnalysisSession).filter(AnalysisSession.clerk_user_id == clerk_user_id).all()
    session_ids = [s.id for s in sessions]
    
    if session_ids:
        db.query(SecurityAlert).filter(SecurityAlert.analysis_session_id.in_(session_ids)).delete(synchronize_session=False)
        db.query(TrafficRecord).filter(TrafficRecord.analysis_session_id.in_(session_ids)).delete(synchronize_session=False)
        db.query(AnalysisSession).filter(AnalysisSession.id.in_(session_ids)).delete(synchronize_session=False)
        db.commit()
    
    # We do not delete files here because multiple users might share files, or we'd have to track files.
    # We can delete user-specific files if they were user-scoped, but for now we skip global file deletion.
    return {"message": "User system data cleared successfully"}
