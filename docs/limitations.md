# System Limitations

While NetSentinel provides robust analysis capabilities, it is important to be technically honest about its limitations:

1. **Unsupervised Anomaly Assumptions**: The Isolation Forest detects statistical outliers. It assumes anomalies are rare and different. An ML anomaly does not automatically represent a confirmed malicious attack, and novel attacks that blend in perfectly with normal traffic volumes might evade detection.
2. **Encrypted Traffic Limits Deep Inspection**: The system relies on volumetric flow statistics (Layer 3 and Layer 4) because inspecting deep packet payloads (Layer 7) on encrypted HTTPS/TLS traffic is impossible without decryption keys.
3. **Threshold Tuning**: The deterministic threat rules (e.g., identifying a "flood") utilize static thresholds. These thresholds may require manual tuning depending on the baseline size of the specific network being monitored.
4. **Offline Analysis vs Online Prevention**: NetSentinel currently processes PCAP files (offline analysis). It is not equivalent to a complete inline enterprise Intrusion Prevention System (IPS) that drops malicious packets in real-time.
5. **Educational Scope**: The system is intended for analysis, research, and educational demonstration rather than deployment in mission-critical enterprise environments.
