# NETSENTINEL
## ML-Based Network Traffic Anomaly Detection & Security Monitoring System

**Presented by:**
[Student Name]

**USN:**
[USN]

**Department:**
[Department]

**College:**
[College Name]

**Under the guidance of:**
[Guide Name]

---
## 2. Introduction
- Global network traffic is expanding exponentially.
- Manual cybersecurity monitoring is virtually impossible.
- Traditional signature-based detection misses zero-day threats.
- **NetSentinel** provides an automated, ML-based pipeline that extracts flow-level features, detects anomalies, and presents interpretable security insights.

---
## 3. Problem Statement
- Massive data volumes overwhelm security analysts.
- Sophisticated threats remain hidden inside legitimate traffic.
- Zero-day vulnerabilities cannot be detected by static signature rules.
- There is a distinct need for an automated anomaly detection system capable of processing network traffic at scale.

---
## 4. Objectives
1. Analyze network traffic from PCAP files.
2. Convert packets into bidirectional network flows.
3. Extract flow-level continuous features.
4. Detect anomalous traffic using machine learning.
5. Identify possible suspicious traffic patterns via heuristics.
6. Calculate unified risk scores.
7. Present results through an interactive web dashboard.

---
## 5. Existing System vs Proposed System

### Existing System
- High reliance on manual inspection (e.g., Wireshark).
- Static, signature-based alerts.
- Inability to flag zero-day behavioral deviations.
- Lack of centralized, web-based visualization.

### Proposed System (NetSentinel)
- Automated offline PCAP ingestion.
- Unsupervised machine learning for zero-day threats.
- Deterministic heuristic analysis for known behaviors.
- Fused risk-scoring and an interactive React dashboard.

---
## 6. System Architecture
```text
PCAP 
 ↓ Network Analysis
 ↓ Flow Construction 
 ↓ Feature Engineering
 ↓ ML Detection (Isolation Forest)
 ↓ Threat Detection
 ↓ Risk Scoring
 ↓ FastAPI 
 ↓ SQLite
 ↓ React Dashboard
```

---
## 7. Network Analysis
- **Parser**: Utilizes Python's `Scapy` library.
- **Flow Construction**: Groups stateless packets by their 5-tuple (IPs, Ports, Protocol).
- **Statistics**: Calculates critical volumetric data (duration, bytes, transmission rates).
- **Result**: Structured network flows that bypass the need for deep payload inspection.

---
## 8. ML Anomaly Detection
```text
Data Cleaning → StandardScaler → Isolation Forest → Anomaly Score
```
**Why Isolation Forest?**
Because this project focuses on anomaly detection, the Isolation Forest can identify unusual observations (outliers) efficiently without requiring every possible attack type to be explicitly labeled.

---
## 9. Threat Detection & Risk Scoring
- **Heuristics**: Scans for Possible Port Scans, Traffic Floods, and DNS Anomalies.
- **Risk Calculation**: 
  `ML Evidence + Rule Evidence + Severity = Risk Score`
- **Risk Levels**:
  - 0–29: LOW
  - 30–59: MEDIUM
  - 60–79: HIGH
  - 80–100: CRITICAL

---
## 10. Technology Stack
- **Frontend**: React, Vite, Tailwind CSS, Recharts
- **Backend**: Python, FastAPI, SQLAlchemy
- **Database**: SQLite
- **Machine Learning**: Scikit-learn, Pandas
- **Network Processing**: Scapy

---
## 11. Dashboard & Interface
[INSERT ACTUAL DASHBOARD SCREENSHOT]

*Key Views: Dashboard Overview, Traffic Explorer, Security Alerts, PCAP Analysis, Analysis History, ML Model Metrics.*

---
## 12. Results
**Analysis Metrics:**
- Total flows analyzed: [ACTUAL VALUE]
- Normal flows: [ACTUAL VALUE]
- Anomalous flows: [ACTUAL VALUE]
- Security alerts: [ACTUAL VALUE]

*(Precision, Recall, and F1-Score require a strictly labeled dataset and remain dynamically calculated by the system if provided).*

---
## 13. Limitations & Future Scope
### Limitations
- PCAP-based analysis rather than guaranteed real-time monitoring.
- An ML anomaly is not automatically a confirmed attack.
- Encrypted traffic can limit inspection.

### Future Scope (Not Implemented)
- Real-time packet capture.
- Deep Learning / Sequence models.
- SIEM integration and automated firewall blocking.

---
## 14. Conclusion & Q&A
**Conclusion:**
NetSentinel proves that fusing Unsupervised Machine Learning with Deterministic Threat Heuristics creates a powerful, scalable foundation for network security analysis.

**THANK YOU**
Questions?
