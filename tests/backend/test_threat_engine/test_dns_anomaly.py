import pytest
from backend.threat_engine.rules.dns_anomaly import evaluate_dns_anomaly
from backend.config.threat_config import DNS_REQUEST_RATE_THRESHOLD

def test_dns_anomaly_not_applicable():
    flows = [{"source_ip": "1.1.1.1", "destination_ip": "2.2.2.2", "protocol": "TCP", "packets_per_second": 100}]
    findings = evaluate_dns_anomaly(flows)
    assert len(findings) == 1
    assert not findings[0].detected
    assert findings[0].threat_type == "NOT_APPLICABLE"

def test_dns_anomaly_normal():
    flows = [{"source_ip": "1.1.1.1", "destination_ip": "2.2.2.2", "protocol": "DNS", "packets_per_second": 10}]
    findings = evaluate_dns_anomaly(flows)
    assert len(findings) == 0

def test_dns_anomaly_suspicious():
    flows = [{"source_ip": "1.1.1.1", "destination_ip": "2.2.2.2", "protocol": "DNS", "packets_per_second": DNS_REQUEST_RATE_THRESHOLD + 10}]
    findings = evaluate_dns_anomaly(flows)
    assert len(findings) == 1
    assert findings[0].detected
    assert findings[0].threat_type == "POSSIBLE_DNS_ANOMALY"
