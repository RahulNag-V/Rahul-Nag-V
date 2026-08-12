# Limitations

It is important to acknowledge the technical boundaries of the current implementation:

1. **PCAP-Based Analysis**: The system processes static PCAP files offline rather than monitoring live network interfaces in real-time.
2. **Volumetric Feature Dependency**: The detection relies on flow statistics. Deep packet inspection (Layer 7) is limited, particularly on encrypted traffic.
3. **ML Confirmation**: Machine learning anomalies represent statistical outliers. They are not automatically confirmed attacks and require context.
4. **Static Thresholds**: The heuristic threat rules rely on static thresholds (e.g., packets per second) which may require manual tuning depending on the specific network's baseline size.
5. **Academic Scope**: The project is intended as an academic security-analysis system, not a replacement for a production SOC or enterprise IDS.
