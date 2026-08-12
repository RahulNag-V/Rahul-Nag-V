# Threat Detection Rules

The NetSentinel threat engine separates anomalous traffic (machine learning) from explicit security threats (heuristics/rules).

## Threat Scope
- **FLOW LEVEL**: Operates on a single connection. E.g., `traffic_flood` and `dns_anomaly`.
- **SESSION LEVEL**: Operates across an entire PCAP file to detect aggregate patterns. E.g., `port_scan`.

## Configured Rules

### 1. Port Scan
- **Type**: `POSSIBLE_PORT_SCAN`
- **Scope**: Session-level
- **Severity**: HIGH
- **Logic**: Identifies a single `source_ip` contacting at least `PORT_SCAN_UNIQUE_PORT_THRESHOLD` (5) distinct `destination_port`s within a time window of `PORT_SCAN_TIME_WINDOW` (60.0s).

### 2. Traffic Flood
- **Type**: `POSSIBLE_TRAFFIC_FLOOD`
- **Scope**: Flow-level
- **Severity**: HIGH
- **Logic**: Identifies flows where the packet rate exceeds `TRAFFIC_FLOOD_PACKET_RATE_THRESHOLD` (1000 pps) or the byte rate exceeds `TRAFFIC_FLOOD_BYTE_RATE_THRESHOLD` (1,000,000 bps).

### 3. DNS Anomaly
- **Type**: `POSSIBLE_DNS_ANOMALY`
- **Scope**: Flow-level
- **Severity**: MEDIUM
- **Logic**: Identifies DNS flows where the packet rate exceeds `DNS_REQUEST_RATE_THRESHOLD` (50 pps), which may indicate a DNS flood or amplification attempt.

## False Positives
The threat engine does **not** assume an ML anomaly constitutes a confirmed attack. An `IsolationForest` anomaly alone generates no alerts, though it does elevate the overarching `risk_score`. Only deterministic matches against the heuristic rules above will generate explicit Security Alerts.
