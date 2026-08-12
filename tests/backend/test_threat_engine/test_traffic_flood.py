import pytest
from backend.threat_engine.rules.traffic_flood import evaluate_traffic_flood
from backend.config.threat_config import TRAFFIC_FLOOD_PACKET_RATE_THRESHOLD, TRAFFIC_FLOOD_BYTE_RATE_THRESHOLD

def test_traffic_flood_normal():
    flows = [{"source_ip": "1.1.1.1", "destination_ip": "2.2.2.2", "packets_per_second": 10, "bytes_per_second": 1000}]
    findings = evaluate_traffic_flood(flows)
    assert len(findings) == 0

def test_traffic_flood_suspicious_pps():
    flows = [{"source_ip": "1.1.1.1", "destination_ip": "2.2.2.2", "packets_per_second": TRAFFIC_FLOOD_PACKET_RATE_THRESHOLD + 10, "bytes_per_second": 1000}]
    findings = evaluate_traffic_flood(flows)
    assert len(findings) == 1
    assert findings[0].detected
    assert findings[0].threat_type == "POSSIBLE_TRAFFIC_FLOOD"

def test_traffic_flood_suspicious_bps():
    flows = [{"source_ip": "1.1.1.1", "destination_ip": "2.2.2.2", "packets_per_second": 10, "bytes_per_second": TRAFFIC_FLOOD_BYTE_RATE_THRESHOLD + 1000}]
    findings = evaluate_traffic_flood(flows)
    assert len(findings) == 1
    assert findings[0].detected
    assert findings[0].threat_type == "POSSIBLE_TRAFFIC_FLOOD"

def test_traffic_flood_grouping():
    # Multiple flows in the same time window should produce 1 finding
    flows = [
        {"source_ip": "1.1.1.1", "destination_ip": "2.2.2.2", "start_time": 10, "packets_per_second": TRAFFIC_FLOOD_PACKET_RATE_THRESHOLD + 10, "bytes_per_second": 1000},
        {"source_ip": "1.1.1.1", "destination_ip": "2.2.2.2", "start_time": 11, "packets_per_second": TRAFFIC_FLOOD_PACKET_RATE_THRESHOLD + 20, "bytes_per_second": 1000},
        {"source_ip": "1.1.1.1", "destination_ip": "2.2.2.2", "start_time": 12, "packets_per_second": TRAFFIC_FLOOD_PACKET_RATE_THRESHOLD + 30, "bytes_per_second": 1000}
    ]
    findings = evaluate_traffic_flood(flows)
    assert len(findings) == 1
    assert findings[0].detected
    assert findings[0].threat_type == "POSSIBLE_TRAFFIC_FLOOD"
