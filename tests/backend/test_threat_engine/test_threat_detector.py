import pytest
from backend.threat_engine.threat_detector import detect_threats
from backend.config.threat_config import TRAFFIC_FLOOD_PACKET_RATE_THRESHOLD

def test_detect_threats_normal():
    flows = [
        {"protocol": "TCP", "packets_per_second": 10, "bytes_per_second": 100}
    ]
    ml_preds = [
        {"prediction": "NORMAL", "anomaly_score": 0.1}
    ]
    
    result = detect_threats(flows, ml_preds)
    assert result.status == "NORMAL"
    assert result.risk_level == "LOW"
    assert len(result.threats) == 0

def test_ml_anomaly_only():
    flows = [
        {"protocol": "TCP", "packets_per_second": 10, "bytes_per_second": 100}
    ]
    ml_preds = [
        {"prediction": "ANOMALY", "anomaly_score": 0.9}
    ]
    
    result = detect_threats(flows, ml_preds)
    assert result.status == "SUSPICIOUS"
    assert len(result.threats) == 0
    assert result.risk_level == "MEDIUM"  # Since score will be 30

def test_detect_threats_full():
    flows = [
        {"protocol": "UDP", "packets_per_second": TRAFFIC_FLOOD_PACKET_RATE_THRESHOLD + 10, "bytes_per_second": 100, "source_ip": "1.1.1.1", "destination_ip": "2.2.2.2"}
    ]
    ml_preds = [
        {"prediction": "ANOMALY", "anomaly_score": 0.95}
    ]
    
    result = detect_threats(flows, ml_preds)
    assert result.status == "SUSPICIOUS"
    assert result.risk_score >= 60  # Base (30) + Traffic Flood HIGH (30) = 60
    assert result.risk_level in ["HIGH", "CRITICAL"]
    assert len(result.threats) == 1
    assert result.threats[0]["threat_type"] == "POSSIBLE_TRAFFIC_FLOOD"
