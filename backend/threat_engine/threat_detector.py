import logging
from typing import List, Dict, Any, Tuple
import copy

from backend.schemas.threat import SecurityAnalysisResult, ThreatFinding
from backend.threat_engine.rules.port_scan import evaluate_port_scan
from backend.threat_engine.rules.traffic_flood import evaluate_traffic_flood
from backend.threat_engine.rules.dns_anomaly import evaluate_dns_anomaly
from backend.threat_engine.risk_scoring import calculate_risk
from backend.threat_engine.alert_builder import build_alerts

logger = logging.getLogger(__name__)

def detect_threats(flows: List[Dict[str, Any]], ml_predictions: List[Dict[str, Any]]) -> SecurityAnalysisResult:
    """
    Executes security rules, calculates risk, and builds a comprehensive security analysis result.
    Expects flows and ML predictions in corresponding order.
    """
    logger.info("Threat analysis started")
    
    findings: List[ThreatFinding] = []
    
    # 1. Evaluate rules that aggregate multiple flows
    flood_findings = evaluate_traffic_flood(flows)
    dns_findings = evaluate_dns_anomaly(flows)
    port_scan_findings = evaluate_port_scan(flows)
    
    findings.extend(flood_findings)
    findings.extend(dns_findings)
    findings.extend(port_scan_findings)
        
    logger.info("Rule evaluation completed")
    
    # Check if ML detected anomalies
    is_anomaly = any(pred.get("prediction") == "ANOMALY" for pred in ml_predictions)
    
    # Get highest anomaly score for reference
    max_anomaly_score = max((pred.get("anomaly_score", 0.0) for pred in ml_predictions), default=0.0)
    
    # 3. Calculate Risk
    risk_score, risk_level = calculate_risk(max_anomaly_score, is_anomaly, findings)
    logger.info("Risk calculation completed")
    
    # 4. Build Alerts
    alerts = build_alerts(risk_score, findings)
    
    # 5. Determine Overall Status
    # Remove duplicates and NOT_APPLICABLE from findings list to form final threats list
    final_threats = []
    for alert in alerts:
        # alert is a SecurityAlert dataclass
        # We can store it as dictionary to match the schema
        alert_dict = {
            "threat_type": alert.alert_type,
            "severity": alert.severity,
            "confidence": alert.confidence,
            "rule_name": "built_alert", # simplified
            "evidence": alert.evidence,
            "source_ip": alert.source_ip,
            "destination_ip": alert.destination_ip,
            "timestamp": alert.timestamp,
            "flow_id": alert.flow_id
        }
        final_threats.append(alert_dict)
        
    if final_threats:
        status = "SUSPICIOUS"
    elif is_anomaly:
        status = "SUSPICIOUS"
        # We NO LONGER append an UNKNOWN_ANOMALY alert here. ML Anomaly just affects status and risk score.
    else:
        status = "NORMAL"
        
    if status == "SUSPICIOUS":
        logger.info(f"Threat detected. Status: SUSPICIOUS, Risk Score: {risk_score}")
        
    result = SecurityAnalysisResult(
        status=status,
        risk_score=risk_score,
        risk_level=risk_level,
        anomaly_score=max_anomaly_score,
        threats=final_threats
    )
    
    logger.info("Alert generated")
    return result
