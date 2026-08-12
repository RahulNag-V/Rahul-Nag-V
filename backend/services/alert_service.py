from sqlalchemy.orm import Session
from typing import Optional
from backend.database.repositories.alert_repository import AlertRepository

class AlertService:
    def __init__(self, db: Session, clerk_user_id: Optional[str] = None):
        self.repo = AlertRepository(db, clerk_user_id)
        self.clerk_user_id = clerk_user_id
        
    def get_alert(self, alert_id: int):
        return self.repo.get_by_id(alert_id)
        
    def update_status(self, alert_id: int, status: str):
        return self.repo.update_status(alert_id, status)
        
    def list_alerts(
        self, 
        page: int = 1, 
        page_size: int = 50,
        severity: Optional[str] = None,
        status: Optional[str] = None,
        alert_type: Optional[str] = None,
        analysis_session_id: Optional[int] = None
    ):
        from backend.database.models import AnalysisSession
        if analysis_session_id is None:
            query = self.repo.db.query(AnalysisSession).filter(AnalysisSession.status == "COMPLETED")
            if self.clerk_user_id:
                query = query.filter(AnalysisSession.clerk_user_id == self.clerk_user_id)
            latest = query.order_by(AnalysisSession.id.desc()).first()
            if not latest:
                return {"items": [], "page": page, "page_size": page_size, "total": 0}
            analysis_session_id = latest.id

        skip = (page - 1) * page_size
        items, total = self.repo.list_paginated(
            skip=skip, 
            limit=page_size,
            severity=severity,
            status=status,
            alert_type=alert_type,
            analysis_session_id=analysis_session_id
        )
        return {
            "items": items,
            "page": page,
            "page_size": page_size,
            "total": total
        }
