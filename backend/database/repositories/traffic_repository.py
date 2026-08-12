from sqlalchemy.orm import Session
from backend.database.models import TrafficRecord
from typing import Optional, List, Tuple

class TrafficRepository:
    def __init__(self, db: Session, clerk_user_id: Optional[str] = None):
        self.db = db
        self.clerk_user_id = clerk_user_id
        
    def create_batch(self, records: List[dict]) -> List[TrafficRecord]:
        db_records = [TrafficRecord(**record) for record in records]
        self.db.add_all(db_records)
        self.db.commit()
        return db_records
        
    def get_by_id(self, traffic_id: int) -> Optional[TrafficRecord]:
        query = self.db.query(TrafficRecord).filter(TrafficRecord.id == traffic_id)
        if self.clerk_user_id:
            from backend.database.models import AnalysisSession
            query = query.join(AnalysisSession, TrafficRecord.analysis_session_id == AnalysisSession.id)\
                         .filter(AnalysisSession.clerk_user_id == self.clerk_user_id)
        return query.first()
        
    def list_paginated(
        self, 
        skip: int = 0, 
        limit: int = 50,
        source_ip: Optional[str] = None,
        destination_ip: Optional[str] = None,
        protocol: Optional[str] = None,
        prediction: Optional[str] = None,
        analysis_session_id: Optional[int] = None
    ) -> Tuple[List[TrafficRecord], int]:
        
        query = self.db.query(TrafficRecord)
        
        if self.clerk_user_id:
            from backend.database.models import AnalysisSession
            query = query.join(AnalysisSession, TrafficRecord.analysis_session_id == AnalysisSession.id)\
                         .filter(AnalysisSession.clerk_user_id == self.clerk_user_id)
        
        if source_ip:
            query = query.filter(TrafficRecord.source_ip == source_ip)
        if destination_ip:
            query = query.filter(TrafficRecord.destination_ip == destination_ip)
        if protocol:
            query = query.filter(TrafficRecord.protocol == protocol)
        if prediction:
            query = query.filter(TrafficRecord.prediction == prediction)
        if analysis_session_id is not None:
            query = query.filter(TrafficRecord.analysis_session_id == analysis_session_id)
            
        total = query.count()
        items = query.order_by(TrafficRecord.id.desc()).offset(skip).limit(limit).all()
        
        return items, total
