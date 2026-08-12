from sqlalchemy.orm import Session
from backend.database.models import AnalysisSession
from typing import Optional, List, Tuple
from datetime import datetime, timezone

class SessionRepository:
    def __init__(self, db: Session, clerk_user_id: Optional[str] = None):
        self.db = db
        self.clerk_user_id = clerk_user_id
        
    def create(self, filename: str) -> AnalysisSession:
        db_session = AnalysisSession(
            filename=filename, 
            status="PROCESSING",
            clerk_user_id=self.clerk_user_id
        )
        self.db.add(db_session)
        self.db.commit()
        self.db.refresh(db_session)
        return db_session
        
    def get_by_id(self, session_id: int) -> Optional[AnalysisSession]:
        query = self.db.query(AnalysisSession).filter(AnalysisSession.id == session_id)
        if self.clerk_user_id:
            query = query.filter(AnalysisSession.clerk_user_id == self.clerk_user_id)
        return query.first()
        
    def update(self, session_id: int, updates: dict) -> Optional[AnalysisSession]:
        session = self.get_by_id(session_id)
        if session:
            for key, value in updates.items():
                setattr(session, key, value)
            self.db.commit()
            self.db.refresh(session)
        return session
        
    def mark_completed(self, session_id: int, status: str = "COMPLETED") -> Optional[AnalysisSession]:
        return self.update(session_id, {
            "status": status, 
            "completed_at": datetime.now(timezone.utc)
        })

    def list_paginated(self, skip: int = 0, limit: int = 50) -> Tuple[List[AnalysisSession], int]:
        query = self.db.query(AnalysisSession)
        if self.clerk_user_id:
            query = query.filter(AnalysisSession.clerk_user_id == self.clerk_user_id)
            
        total = query.count()
        items = query.order_by(AnalysisSession.id.desc()).offset(skip).limit(limit).all()
        return items, total
