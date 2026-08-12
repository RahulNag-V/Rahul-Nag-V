from pydantic import BaseModel, ConfigDict, Field
from typing import Optional
from datetime import datetime

class AnalysisSessionResponse(BaseModel):
    analysis_id: int = Field(validation_alias="id")
    filename: str
    
    started_at: datetime
    completed_at: Optional[datetime] = None
    
    total_packets: int
    total_bytes: int
    total_flows: int
    
    normal_flows: int
    anomalous_flows: int
    
    alert_count: int
    
    status: str
    error_message: Optional[str] = None
    created_at: datetime
    
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

class AnalysisUploadResponse(BaseModel):
    analysis_id: int
    status: str
    filename: str
    total_flows: int = 0
    normal_flows: int = 0
    anomalous_flows: int = 0
    alert_count: int = 0
