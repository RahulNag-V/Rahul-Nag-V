# NetSentinel - Final Project Report Outline

Use this template to generate your final College Mini-Project Report.

---

**1. Cover Page**
- Project Title: NetSentinel — ML-Based Network Traffic Anomaly Detection & Security Monitoring System
- Submitted By: [Your Name/USN]
- Under Guidance Of: [Guide Name]
- [College Name]

**2. Certificate**
- Standard college format holding HOD and Guide signatures.

**3. Declaration**
- Declare the project is original work utilizing Scapy, FastAPI, React, and Scikit-learn.

**4. Acknowledgement**
- Standard acknowledgements.

**5. Abstract**
- *Draft:* Network security requires hybrid approaches to catch zero-day exploits. NetSentinel combines a deterministic threat engine for known attack patterns (e.g., Port Scans, SYN Floods) with an Unsupervised Machine Learning model (Isolation Forest) for statistical anomaly detection. By parsing raw PCAPs into statistical network flows and visualizing them on a React-based dashboard, NetSentinel provides an accessible, robust security analysis platform.

**6. Table of Contents**
**7. List of Figures**
- Figure 1: Architecture Diagram
- Figure 2: Dashboard UI
- Figure 3: Traffic Flow Explorer
- Figure 4: ML Metrics (Confusion Matrix)

**8. Introduction**
- Importance of network security.
- The shift from purely signature-based to hybrid ML+Signature approaches.

**9. Problem Statement**
- Traditional IDS cannot catch zero-day attacks and produce overwhelming logs. A tool is needed to condense PCAPs into readable alerts and identify statistical outliers automatically.

**10. Objectives**
- Parse `.pcap` files into network flows using Python (`scapy`).
- Detect deterministic threats (floods, port scans).
- Detect anomalies using an Unsupervised ML algorithm.
- Present data via a REST API to a modern React frontend.

**11. Existing System**
- Wireshark: Highly manual, requires deep networking knowledge, lacks automated threat scoring.
- Snort/Suricata: Purely signature-based, steep learning curve.

**12. Proposed System**
- A unified web application combining automated parsing, ML inference, and visual risk-scoring.

**13. Requirements**
- Hardware: Minimum 4GB RAM for ML model inference and React rendering.
- Software: Python 3.14+, Node v18+, SQLite.

**14. Architecture**
- Diagram flow: PCAP -> Network Layer -> ML Engine -> Threat Engine -> FastAPI -> React Dashboard.

**15. Methodology**
- Detail how packets are grouped into "flows" by a 5-tuple (Src IP, Dst IP, Src Port, Dst Port, Protocol).

**16. Network Analysis**
- Explain `scapy` packet parsing. Extraction of byte counts, duration, and packet rates.

**17. Machine Learning**
- Explain **Isolation Forest**. Note that it's Unsupervised, meaning it doesn't need labeled attack data; it builds boundaries around normal traffic and flags outliers.

**18. Threat Detection**
- Explain the 3 built rules: DNS Anomaly (excessive DNS without HTTP), Port Scan (rapid varied port connections), Traffic Flood (high packet-per-second ratios).

**19. Risk Scoring**
- CRITICAL, HIGH, MEDIUM, LOW scaling based on confidence and whether both ML and Security Rules flagged the same IP.

**20. Backend**
- FastAPI structure, asynchronous execution, RESTful schemas.

**21. Frontend**
- React, TailwindCSS, polling mechanism for async backend tasks.

**22. Database**
- SQLite via SQLAlchemy. Relational mapping between Sessions, Traffic, and Alerts.

**23. Testing**
- Mention the Pytest suite (39 passing unit and integration tests).

**24. Results**
- Evaluated on a 42-flow extraction. The model (Isolation Forest) output metrics resulting in distinct True/False Positive bounds. Show the Confusion Matrix parsed in Phase 16.

**25. Limitations**
- Analysis is PCAP-based, not inline real-time.
- ML anomalies do not mean a confirmed attack.
- Encrypted payloads block deep-packet signature matching.

**26. Future Scope**
- Implement DPDK/eBPF for live-traffic capture.
- Integrate Deep Learning models.
- Send alerts to a SIEM.

**27. Conclusion**
- NetSentinel successfully proves that a full-stack, hybrid ML+Heuristic network monitor is achievable and provides rapid situational awareness over raw PCAP files.

**28. References**
- Scapy Documentation
- Scikit-learn (Isolation Forest)
- FastAPI Documentation
- React Documentation
