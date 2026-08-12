from sqlalchemy.orm import Session
from backend.database.models import SecurityAlert
from typing import Optional, List, Tuple

class AlertRepository:
    def __init__(self, db: Session, clerk_user_id: Optional[str] = None):
        self.db = db
        self.clerk_user_id = clerk_user_id
        
    def create_batch(self, records: List[dict]):
        db_records = [SecurityAlert(**record) for record in records]
        self.db.add_all(db_records)
        self.db.commit()
        
    def get_by_id(self, alert_id: int) -> Optional[SecurityAlert]:
        query = self.db.query(SecurityAlert).filter(SecurityAlert.id == alert_id)
        if self.clerk_user_id:
            from backend.database.models import AnalysisSession
            query = query.join(AnalysisSession, SecurityAlert.analysis_session_id == AnalysisSession.id)\
                         .filter(AnalysisSession.clerk_user_id == self.clerk_user_id)
        return query.first()
        
    def update_status(self, alert_id: int, status: str) -> Optional[SecurityAlert]:
        alert = self.get_by_id(alert_id)
        if alert:
            alert.status = status
            self.db.commit()
            self.db.refresh(alert)
        return alert

    def list_paginated(
        self, 
        skip: int = 0, 
        limit: int = 50,
        severity: Optional[str] = None,
        status: Optional[str] = None,
        alert_type: Optional[str] = None,
        analysis_session_id: Optional[int] = None
    ) -> Tuple[List[SecurityAlert], int]:
        
        query = self.db.query(SecurityAlert)
        
        if self.clerk_user_id:
            from backend.database.models import AnalysisSession
            query = query.join(AnalysisSession, SecurityAlert.analysis_session_id == AnalysisSession.id)\
                         .filter(AnalysisSession.clerk_user_id == self.clerk_user_id)
        
        if severity:
            query = query.filter(SecurityAlert.severity == severity)
        if status:
            query = query.filter(SecurityAlert.status == status)
        if alert_type:
            query = query.filter(SecurityAlert.alert_type == alert_type)
        if analysis_session_id is not None:
            query = query.filter(SecurityAlert.analysis_session_id == analysis_session_id)
            
        total = query.count()
        items = query.order_by(SecurityAlert.id.desc()).offset(skip).limit(limit).all()
        
        return items, total
