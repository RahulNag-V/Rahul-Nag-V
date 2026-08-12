import pytest
from backend.threat_engine.rules.port_scan import evaluate_port_scan
from backend.config.threat_config import PORT_SCAN_UNIQUE_PORT_THRESHOLD, PORT_SCAN_TIME_WINDOW

def test_port_scan_normal():
    flows = [
        {"source_ip": "10.0.0.1", "destination_ip": "10.0.0.2", "destination_port": 80, "start_time": 100, "end_time": 101},
        {"source_ip": "10.0.0.1", "destination_ip": "10.0.0.2", "destination_port": 443, "start_time": 102, "end_time": 103}
    ]
    findings = evaluate_port_scan(flows)
    assert len(findings) == 0

def test_port_scan_suspicious():
    flows = []
    # Trigger threshold
    for i in range(PORT_SCAN_UNIQUE_PORT_THRESHOLD + 1):
        flows.append({
            "source_ip": "192.168.1.100",
            "destination_ip": "10.0.0.5",
            "destination_port": 1000 + i, 
            "start_time": 100.0, 
            "end_time": 100.0 + (PORT_SCAN_TIME_WINDOW / 2)
        })
    
    findings = evaluate_port_scan(flows)
    assert len(findings) == 1
    finding = findings[0]
    assert finding.detected
    assert finding.threat_type == "POSSIBLE_PORT_SCAN"
    assert finding.severity == "HIGH"
    assert finding.source_ip == "192.168.1.100"
    assert finding.destination_ip == "10.0.0.5"
    assert len(finding.evidence) > 0
    
def test_port_scan_multiple_targets():
    flows = []
    # Same source scanning two different targets
    for i in range(PORT_SCAN_UNIQUE_PORT_THRESHOLD + 1):
        flows.append({
            "source_ip": "192.168.1.100", 
            "destination_ip": "10.0.0.5",
            "destination_port": 1000 + i, 
            "start_time": 100.0, 
            "end_time": 101.0
        })
        flows.append({
            "source_ip": "192.168.1.100", 
            "destination_ip": "10.0.0.6",
            "destination_port": 2000 + i, 
            "start_time": 100.0, 
            "end_time": 101.0
        })
    
    findings = evaluate_port_scan(flows)
    assert len(findings) == 2
    
def test_port_scan_too_slow():
    flows = []
    # Above threshold but over a very long time
    for i in range(PORT_SCAN_UNIQUE_PORT_THRESHOLD + 1):
        flows.append({
            "source_ip": "192.168.1.200", 
            "destination_ip": "10.0.0.5",
            "destination_port": 1000 + i, 
            "start_time": 100.0 + (i * PORT_SCAN_TIME_WINDOW), 
            "end_time": 101.0 + (i * PORT_SCAN_TIME_WINDOW)
        })
    
    findings = evaluate_port_scan(flows)
    assert len(findings) == 0
