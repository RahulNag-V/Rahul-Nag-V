import pytest
from backend.threat_engine.risk_scoring import calculate_risk
from backend.schemas.threat import ThreatFinding

def test_risk_scoring_normal():
    score, level = calculate_risk(0.0, False, [])
    assert score == 0
    assert level == "LOW"

def test_risk_scoring_anomaly_only():
    score, level = calculate_risk(1.0, True, [])
    # Only ML_ANOMALY_BASE_SCORE = 30
    assert score == 30
    assert level == "MEDIUM"

def test_risk_scoring_threats():
    finding1 = ThreatFinding(detected=True, threat_type="T1", severity="HIGH", confidence=1.0, rule_name="r1")
    finding2 = ThreatFinding(detected=True, threat_type="T2", severity="CRITICAL", confidence=1.0, rule_name="r2")
    
    score, level = calculate_risk(0.0, False, [finding1, finding2])
    # HIGH(30) + CRITICAL(50) = 80
    assert score == 80
    assert level == "CRITICAL"

def test_risk_scoring_cap():
    finding1 = ThreatFinding(detected=True, threat_type="T1", severity="CRITICAL", confidence=1.0, rule_name="r1")
    finding2 = ThreatFinding(detected=True, threat_type="T2", severity="CRITICAL", confidence=1.0, rule_name="r2")
    finding3 = ThreatFinding(detected=True, threat_type="T3", severity="CRITICAL", confidence=1.0, rule_name="r3")
    
    score, level = calculate_risk(1.0, True, [finding1, finding2, finding3])
    # Should cap at 100
    assert score == 100
    assert level == "CRITICAL"

def test_risk_level_boundaries():
    # Helper to mock calculate_risk easily by overriding the score
    from backend.threat_engine.risk_scoring import LOW_RISK_MAX, MEDIUM_RISK_MAX, HIGH_RISK_MAX
    import backend.threat_engine.risk_scoring as rs

    # Manually test the exact boundaries based on the mapped scores
    # 29 -> LOW
    rs.THREAT_SEVERITY_SCORES["TEST_29"] = 29
    f_29 = ThreatFinding(detected=True, threat_type="T", severity="TEST_29", confidence=1.0, rule_name="r")
    assert calculate_risk(0.0, False, [f_29]) == (29, "LOW")

    # 30 -> MEDIUM
    rs.THREAT_SEVERITY_SCORES["TEST_30"] = 30
    f_30 = ThreatFinding(detected=True, threat_type="T", severity="TEST_30", confidence=1.0, rule_name="r")
    assert calculate_risk(0.0, False, [f_30]) == (30, "MEDIUM")

    # 59 -> MEDIUM
    rs.THREAT_SEVERITY_SCORES["TEST_59"] = 59
    f_59 = ThreatFinding(detected=True, threat_type="T", severity="TEST_59", confidence=1.0, rule_name="r")
    assert calculate_risk(0.0, False, [f_59]) == (59, "MEDIUM")

    # 60 -> HIGH
    rs.THREAT_SEVERITY_SCORES["TEST_60"] = 60
    f_60 = ThreatFinding(detected=True, threat_type="T", severity="TEST_60", confidence=1.0, rule_name="r")
    assert calculate_risk(0.0, False, [f_60]) == (60, "HIGH")

    # 79 -> HIGH
    rs.THREAT_SEVERITY_SCORES["TEST_79"] = 79
    f_79 = ThreatFinding(detected=True, threat_type="T", severity="TEST_79", confidence=1.0, rule_name="r")
    assert calculate_risk(0.0, False, [f_79]) == (79, "HIGH")

    # 80 -> CRITICAL
    rs.THREAT_SEVERITY_SCORES["TEST_80"] = 80
    f_80 = ThreatFinding(detected=True, threat_type="T", severity="TEST_80", confidence=1.0, rule_name="r")
    assert calculate_risk(0.0, False, [f_80]) == (80, "CRITICAL")

def test_severity_mapping():
    # Exactly 1x HIGH threat = 30 / MEDIUM
    finding = ThreatFinding(detected=True, threat_type="T1", severity="HIGH", confidence=1.0, rule_name="r1")
    score, level = calculate_risk(0.0, False, [finding])
    assert score == 30
    assert level == "MEDIUM"

def test_risk_is_not_anomaly_score():
    # Verify anomaly_score doesn't arbitrarily bleed into risk score as a raw float
    score, level = calculate_risk(0.99, False, [])
    # Even if anomaly_score is 0.99, if is_anomaly is False, risk is 0
    assert score == 0
    
    score, level = calculate_risk(0.99, True, [])
    # If is_anomaly is True, it adds exactly ML_ANOMALY_BASE_SCORE (30), not 0.99
    assert score == 30
