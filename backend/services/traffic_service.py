from sqlalchemy.orm import Session
from typing import Optional
from backend.database.repositories.traffic_repository import TrafficRepository

class TrafficService:
    def __init__(self, db: Session, clerk_user_id: Optional[str] = None):
        self.repo = TrafficRepository(db, clerk_user_id)
        self.clerk_user_id = clerk_user_id
        
    def get_traffic(self, traffic_id: int):
        return self.repo.get_by_id(traffic_id)
        
    def list_traffic(
        self, 
        page: int = 1, 
        page_size: int = 50,
        source_ip: Optional[str] = None,
        destination_ip: Optional[str] = None,
        protocol: Optional[str] = None,
        prediction: Optional[str] = None,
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
            source_ip=source_ip,
            destination_ip=destination_ip,
            protocol=protocol,
            prediction=prediction,
            analysis_session_id=analysis_session_id
        )
        return {
            "items": items,
            "page": page,
            "page_size": page_size,
            "total": total
        }
