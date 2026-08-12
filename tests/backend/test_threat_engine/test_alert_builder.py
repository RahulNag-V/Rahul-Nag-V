import pytest
from backend.threat_engine.alert_builder import build_alerts
from backend.schemas.threat import ThreatFinding

def test_build_alerts():
    findings = [
        ThreatFinding(
            detected=True,
            threat_type="POSSIBLE_PORT_SCAN",
            severity="HIGH",
            confidence=0.9,
            rule_name="port_scan",
            evidence=["Evidence 1", "Evidence 2"],
            source_ip="10.0.0.1",
            destination_ip="MULTIPLE",
            timestamp=12345.0
        ),
        ThreatFinding(
            detected=False,
            threat_type="NOT_APPLICABLE",
            severity="LOW",
            confidence=0.0,
            rule_name="rule"
        )
    ]
    
    alerts = build_alerts(85, findings)
    assert len(alerts) == 1
    alert = alerts[0]
    assert alert.alert_type == "POSSIBLE_PORT_SCAN"
    assert alert.risk_score == 85
    assert "Evidence 1; Evidence 2" in alert.description
