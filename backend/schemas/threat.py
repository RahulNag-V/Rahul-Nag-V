from dataclasses import dataclass, field
from typing import List, Dict, Any, Optional

@dataclass
class ThreatFinding:
    detected: bool
    threat_type: str
    severity: str
    confidence: float
    rule_name: str
    evidence: List[str] = field(default_factory=list)
    source_ip: Optional[str] = None
    destination_ip: Optional[str] = None
    timestamp: Optional[float] = None
    flow_id: Optional[str] = None

@dataclass
class SecurityAnalysisResult:
    status: str
    risk_score: int
    risk_level: str
    anomaly_score: float
    threats: List[Dict[str, Any]] = field(default_factory=list)

@dataclass
class SecurityAlert:
    alert_type: str
    severity: str
    risk_score: int
    source_ip: str
    destination_ip: str
    timestamp: float
    confidence: float
    description: str
    evidence: List[str]
    flow_id: Optional[str] = None
