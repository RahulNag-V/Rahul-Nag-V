from typing import List, Dict, Any
from backend.schemas.threat import ThreatFinding
from backend.config.threat_config import TRAFFIC_FLOOD_PACKET_RATE_THRESHOLD, TRAFFIC_FLOOD_BYTE_RATE_THRESHOLD

def evaluate_traffic_flood(flows: List[Dict[str, Any]]) -> List[ThreatFinding]:
    """
    Evaluates flows to detect possible traffic flood (DoS) patterns.
    Groups flows by (source, destination, time window) to aggregate across multiple micro-flows (e.g. randomized ports).
    """
    findings = []
    
    # We use a simple 60-second window by default for grouping
    TIME_WINDOW = 60
    grouped_data = {}
    
    for flow in flows:
        src = flow.get("source_ip")
        dst = flow.get("destination_ip")
        start_time = flow.get("start_time", 0)
        end_time = flow.get("end_time", 0)
        packet_count = flow.get("packet_count", 0)
        total_bytes = flow.get("total_bytes", 0)
        
        # Fallback to rate fields if packet count isn't explicitly provided but pps is available
        if packet_count == 0 and flow.get("packets_per_second"):
            # Assume it's an aggregated flow from test cases
            pps = flow.get("packets_per_second", 0)
            bps = flow.get("bytes_per_second", 0)
            packet_count = int(pps) if flow.get("flow_duration", 0) == 0 else int(pps * flow.get("flow_duration", 0))
            if packet_count == 0: packet_count = int(pps)
            total_bytes = int(bps) if flow.get("flow_duration", 0) == 0 else int(bps * flow.get("flow_duration", 0))
            if total_bytes == 0: total_bytes = int(bps)
            
        if not src or not dst:
            continue
            
        window_key = int(start_time // TIME_WINDOW)
        group_key = (src, dst, window_key)
        
        if group_key not in grouped_data:
            grouped_data[group_key] = {
                "total_packets": 0,
                "total_bytes": 0,
                "min_time": start_time,
                "max_time": end_time,
                "flow_id": flow.get("flow_id")
            }
            
        grouped_data[group_key]["total_packets"] += packet_count
        grouped_data[group_key]["total_bytes"] += total_bytes
        grouped_data[group_key]["min_time"] = min(grouped_data[group_key]["min_time"], start_time)
        grouped_data[group_key]["max_time"] = max(grouped_data[group_key]["max_time"], end_time)
        
    for (src, dst, window_key), data in grouped_data.items():
        detected = False
        evidence = []
        
        duration = max(0.0, data["max_time"] - data["min_time"])
        duration_for_rate = duration if duration > 0 else 1.0
        
        pps = data["total_packets"] / duration_for_rate
        bps = data["total_bytes"] / duration_for_rate
        
        if pps >= TRAFFIC_FLOOD_PACKET_RATE_THRESHOLD:
            detected = True
            evidence.append(f"Abnormally high packet rate observed: {pps:.2f} pkts/s")
            
        if bps >= TRAFFIC_FLOOD_BYTE_RATE_THRESHOLD:
            detected = True
            evidence.append(f"Abnormally high byte rate observed: {bps:.2f} bytes/s")
            
        if detected:
            findings.append(ThreatFinding(
                detected=True,
                threat_type="POSSIBLE_TRAFFIC_FLOOD",
                severity="HIGH",
                confidence=0.80,
                rule_name="traffic_flood",
                evidence=evidence,
                source_ip=src,
                destination_ip=dst,
                timestamp=data["max_time"],
                flow_id=data["flow_id"]
            ))
            
    return findings
