from pydantic import BaseModel, ConfigDict
from typing import List, Optional
from datetime import datetime

class TrafficRecordBase(BaseModel):
    flow_id: str
    source_ip: str
    destination_ip: str
    source_port: Optional[int] = None
    destination_port: Optional[int] = None
    protocol: str
    
    packet_count: int
    total_bytes: int
    flow_duration: float
    average_packet_size: float
    packets_per_second: float
    bytes_per_second: float
    
    prediction: str
    anomaly_score: float

class TrafficRecordResponse(TrafficRecordBase):
    id: int
    analysis_session_id: int
    timestamp: float
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True)

class PaginatedTrafficResponse(BaseModel):
    items: List[TrafficRecordResponse]
    page: int
    page_size: int
    total: int
