from typing import List, Tuple
from backend.schemas.threat import ThreatFinding
from backend.config.threat_config import (
    LOW_RISK_MAX, MEDIUM_RISK_MAX, HIGH_RISK_MAX, CRITICAL_RISK_MAX,
    ML_ANOMALY_BASE_SCORE, THREAT_SEVERITY_SCORES
)

def calculate_risk(anomaly_score: float, is_anomaly: bool, findings: List[ThreatFinding]) -> Tuple[int, str]:
    """
    Calculates a transparent risk score based on ML anomaly output and threat rule findings.
    Returns:
        tuple: (numeric_score, risk_level)
    """
    score = 0
    
    # 1. Base ML Anomaly Contribution
    if is_anomaly:
        score += ML_ANOMALY_BASE_SCORE
        
    # 2. Threat Rule Contributions
    # Avoid double-counting the exact same rule if it fired multiple times 
    # (e.g. on multiple flows in a batch), although we can just add them.
    # Let's add them up up to a cap.
    
    for finding in findings:
        if finding.detected and finding.threat_type != "NOT_APPLICABLE":
            severity = finding.severity.upper()
            score += THREAT_SEVERITY_SCORES.get(severity, 0)
            
    # Cap score at 100
    score = min(score, CRITICAL_RISK_MAX)
    score = max(score, 0)
    
    # Determine level
    if score <= LOW_RISK_MAX:
        level = "LOW"
    elif score <= MEDIUM_RISK_MAX:
        level = "MEDIUM"
    elif score <= HIGH_RISK_MAX:
        level = "HIGH"
    else:
        level = "CRITICAL"
        
    return score, level
