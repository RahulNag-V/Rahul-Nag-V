from typing import List, Dict, Any
from backend.schemas.threat import ThreatFinding
from backend.config.threat_config import DNS_REQUEST_RATE_THRESHOLD

def evaluate_dns_anomaly(flows: List[Dict[str, Any]]) -> List[ThreatFinding]:
    """
    Evaluates DNS flows for abnormal behaviors (e.g. DNS flood or excessive lookups).
    Groups flows by (source, destination, time window) to prevent duplicate alerts.
    Returns NOT_APPLICABLE if no DNS traffic exists.
    """
    findings = []
    has_dns = False
    
    TIME_WINDOW = 60
    grouped_data = {}
    
    for flow in flows:
        protocol = flow.get("protocol", "").upper()
        if protocol != "DNS":
            continue
            
        has_dns = True
        src = flow.get("source_ip")
        dst = flow.get("destination_ip")
        start_time = flow.get("start_time", 0)
        pps = flow.get("packets_per_second", 0)
        end_time = flow.get("end_time", 0)
        
        if not src or not dst:
            continue
            
        window_key = int(start_time // TIME_WINDOW)
        group_key = (src, dst, window_key)
        
        if group_key not in grouped_data:
            grouped_data[group_key] = {
                "max_pps": 0,
                "latest_time": 0,
                "flow_id": flow.get("flow_id")
            }
            
        grouped_data[group_key]["max_pps"] = max(grouped_data[group_key]["max_pps"], pps)
        grouped_data[group_key]["latest_time"] = max(grouped_data[group_key]["latest_time"], end_time)
        
    for (src, dst, window_key), data in grouped_data.items():
        if data["max_pps"] >= DNS_REQUEST_RATE_THRESHOLD:
            evidence = [
                f"Unusually high DNS request frequency: {data['max_pps']:.2f} packets/s"
            ]
            findings.append(ThreatFinding(
                detected=True,
                threat_type="POSSIBLE_DNS_ANOMALY",
                severity="MEDIUM",
                confidence=0.75,
                rule_name="dns_anomaly",
                evidence=evidence,
                source_ip=src,
                destination_ip=dst,
                timestamp=data["latest_time"],
                flow_id=data["flow_id"]
            ))
            
    if not has_dns:
        # Not applicable if no DNS info is available
        findings.append(ThreatFinding(
            detected=False,
            threat_type="NOT_APPLICABLE",
            severity="LOW",
            confidence=0.0,
            rule_name="dns_anomaly"
        ))
        
    return findings
