# Chapter 12: Threat Detection

While ML handles unknown anomalies, the deterministic Threat Engine identifies known attack vectors.

1. **Possible Port Scan**: Identifies a single source IP connecting to a high number of unique destination ports on a target IP within a short time window.
2. **Possible Traffic Flood**: Detects Denial of Service (DoS) conditions by flagging flows where the `packets_per_second` or `bytes_per_second` exceed configured massive thresholds.
3. **Possible DNS Anomaly**: Monitors for excessive UDP traffic on port 53, which may indicate DNS tunneling or data exfiltration attempts.

For each detection, the engine generates a `ThreatFinding` containing the rule name, severity, and human-readable evidence.
