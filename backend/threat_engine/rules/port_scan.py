from typing import List, Dict, Any
from backend.schemas.threat import ThreatFinding
from backend.config.threat_config import PORT_SCAN_UNIQUE_PORT_THRESHOLD, PORT_SCAN_TIME_WINDOW

def evaluate_port_scan(flows: List[Dict[str, Any]]) -> List[ThreatFinding]:
    """
    Evaluates a list of flows to detect possible port scans.
    A port scan is suspected if the same source IP contacts multiple distinct destination ports
    on the same destination IP within a short time window.
    """
    findings = []
    if not flows:
        return findings
        
    # Group by (source IP, destination IP, time_window)
    # We can bucket by time window if we want, but for now just group by src, dst and track min/max time
    # Actually, a more robust way is to bucket by PORT_SCAN_TIME_WINDOW (e.g. 60s)
    # window_index = start_time // PORT_SCAN_TIME_WINDOW
    
    grouped_data = {}
    
    for flow in flows:
        src = flow.get("source_ip")
        dst = flow.get("destination_ip")
        dst_port = flow.get("destination_port")
        start_time = flow.get("start_time", 0)
        end_time = flow.get("end_time", 0)
        
        if not src or not dst or dst_port is None:
            continue
            
        # Create a discrete time window key to separate independent scans over time
        window_key = int(start_time // PORT_SCAN_TIME_WINDOW) if PORT_SCAN_TIME_WINDOW > 0 else 0
        group_key = (src, dst, window_key)
        
        if group_key not in grouped_data:
            grouped_data[group_key] = {
                "ports": set(),
                "min_time": start_time,
                "max_time": end_time
            }
            
        grouped_data[group_key]["ports"].add(dst_port)
        grouped_data[group_key]["min_time"] = min(grouped_data[group_key]["min_time"], start_time)
        grouped_data[group_key]["max_time"] = max(grouped_data[group_key]["max_time"], end_time)
        
    for (src, dst, window_key), data in grouped_data.items():
        ports = data["ports"]
        duration = data["max_time"] - data["min_time"]
        
        # Check against thresholds
        if len(ports) >= PORT_SCAN_UNIQUE_PORT_THRESHOLD:
            # If duration is short enough or fits within the window conceptually
            evidence = [
                f"Source {src} contacted {len(ports)} distinct destination ports on {dst}.",
                f"Activity occurred within a {duration:.2f}s time window."
            ]
            findings.append(ThreatFinding(
                detected=True,
                threat_type="POSSIBLE_PORT_SCAN",
                severity="HIGH",
                confidence=0.85,
                rule_name="port_scan",
                evidence=evidence,
                source_ip=src,
                destination_ip=dst,
                timestamp=data["max_time"]
            ))
                
    return findings
