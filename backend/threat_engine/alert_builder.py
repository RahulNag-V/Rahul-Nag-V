from typing import List, Dict, Any
from backend.schemas.threat import ThreatFinding, SecurityAlert

def build_alerts(risk_score: int, findings: List[ThreatFinding]) -> List[SecurityAlert]:
    """
    Converts valid threat findings into structured SecurityAlert objects.
    """
    alerts = []
    
    for finding in findings:
        if finding.detected and finding.threat_type != "NOT_APPLICABLE":
            
            # Construct a readable description from evidence
            if finding.evidence:
                description = f"Detected {finding.threat_type.replace('_', ' ').lower()}. Evidence: " + "; ".join(finding.evidence)
            else:
                description = f"Detected {finding.threat_type.replace('_', ' ').lower()}."
                
            alert = SecurityAlert(
                alert_type=finding.threat_type,
                severity=finding.severity,
                risk_score=risk_score,
                source_ip=finding.source_ip or "UNKNOWN",
                destination_ip=finding.destination_ip or "UNKNOWN",
                timestamp=finding.timestamp or 0.0,
                confidence=finding.confidence,
                description=description,
                evidence=finding.evidence,
                flow_id=finding.flow_id
            )
            alerts.append(alert)
            
    return alerts
