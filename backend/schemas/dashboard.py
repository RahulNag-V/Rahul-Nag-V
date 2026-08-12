from pydantic import BaseModel
from typing import Dict

class DashboardStatsResponse(BaseModel):
    total_flows: int
    normal_flows: int
    anomalous_flows: int
    
    total_alerts: int
    high_risk_alerts: int
    medium_risk_alerts: int
    low_risk_alerts: int
    
    protocol_distribution: Dict[str, int]
    threat_distribution: Dict[str, int]
