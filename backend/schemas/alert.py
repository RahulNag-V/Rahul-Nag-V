from pydantic import BaseModel, ConfigDict
from typing import List, Optional
from datetime import datetime

class AlertStatusUpdate(BaseModel):
    status: str # OPEN, REVIEWED, RESOLVED

class SecurityAlertResponse(BaseModel):
    id: int
    analysis_session_id: int
    traffic_id: Optional[int] = None
    
    timestamp: float
    alert_type: str
    rule_name: str
    
    source_ip: str
    destination_ip: str
    
    severity: str
    confidence: float
    
    risk_score: int
    risk_level: str
    
    status: str
    description: str
    evidence: List[str]
    
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)

class PaginatedAlertResponse(BaseModel):
    items: List[SecurityAlertResponse]
    page: int
    page_size: int
    total: int
