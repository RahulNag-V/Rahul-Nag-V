# NETSENTINEL
## ML-Based Network Traffic Anomaly Detection & Security Monitoring System

**Student Name:** [Student Name]
**USN / Register Number:** [USN]
**Department:** [Department]
**College:** [College]
**Guide Name:** [Guide Name]
**Academic Year:** [Year]

---
## Slide 2: Problem Statement
- Modern networks generate large volumes of traffic.
- Manually analyzing every packet or connection is difficult.
- Suspicious traffic patterns may be hidden inside normal traffic.
- An automated system is needed to identify unusual network behavior and provide meaningful security indicators.

---
## Slide 3: Motivation
- Large network traffic volume makes manual inspection difficult.
- We need automated analysis.
- Machine Learning can identify unusual patterns.
- Rule-based analysis adds interpretable security signals.
- A centralized dashboard makes results easier to understand.

---
## Slide 4: Objectives
1. Analyze network traffic from PCAP files.
2. Construct network flows.
3. Extract flow-level features.
4. Detect anomalous traffic using machine learning.
5. Identify possible suspicious traffic patterns.
6. Calculate risk scores.
7. Store analysis results.
8. Present results through a web dashboard.

---
## Slide 5: Existing System vs Proposed System

### Existing / Traditional Approach
- Manual traffic inspection
- Limited automation
- Large amount of raw packet information
- Difficult anomaly identification
- Limited centralized visualization

### Proposed NetSentinel
- Automated PCAP analysis
- Flow-level feature extraction
- ML-based anomaly detection
- Rule-based threat analysis
- Risk scoring
- Centralized dashboard

---
## Slide 6: System Architecture
```text
PCAP
 ↓
Network Analysis
 ↓
Flow Construction
 ↓
Feature Engineering
 ↓
ML Anomaly Detection
 ↓
Threat Detection
 ↓
Risk Scoring
 ↓
FastAPI
 ↓
SQLite
 ↓
React Dashboard
```
*NetSentinel is a modular, multi-tier application seamlessly integrating data engineering, machine learning, and full-stack web development.*

---
## Slide 7: Network Analysis
- **PCAP** → Raw network capture ingested.
- **Packet Parsing** → Scapy parses individual packets.
- **Protocol Identification** → Distinguishes TCP/UDP/ICMP.
- **Flow Construction** → Bidirectional 5-tuple aggregation.
- **Traffic Statistics** → Calculates duration, payload sizes, transmission rates.
- **Structured Network Flow** → Outputs a standardized dictionary for ML.

---
## Slide 8: Machine Learning
```text
Network Flow → Feature Extraction → Data Cleaning → Preprocessing → Isolation Forest → Anomaly Score → Normal / Anomaly
```
### Why Isolation Forest?
Because this project focuses on anomaly detection, the Isolation Forest can identify unusual observations (zero-day anomalies) without requiring every possible attack type to be explicitly labeled.

---
## Slide 9: Threat Detection
- **Possible Port Scan**: Identifies rapid sequential connection attempts to multiple destination ports.
- **Possible Traffic Flood**: Detects unusually high packet transmission rates.
- **Possible DNS Anomaly**: Monitors excessive DNS queries.

*Observed pattern → Rule evaluation → Threat finding → Evidence*

---
## Slide 10: Risk Scoring
**ML Anomaly Evidence + Rule-Based Evidence + Severity = Risk Score → Risk Level**

- **0–29**: LOW
- **30–59**: MEDIUM
- **60–79**: HIGH
- **80–100**: CRITICAL

*Risk score represents the system's assessment of observed suspicious behavior. It is not a probability that an attack has occurred.*

---
## Slide 11: Backend & Database
```text
React → REST API → FastAPI → Service Layer → SQLAlchemy → SQLite
```
**Major Database Entities:**
1. Analysis Sessions
2. Traffic Records
3. Security Alerts

---
## Slide 12: Dashboard
[INSERT ACTUAL DASHBOARD SCREENSHOT]
- Dashboard Overview
- Traffic Explorer
- Security Alerts
- PCAP Analysis
- Analysis History
- ML Model

---
## Slide 13: Results
**Performance Metrics:**
- Precision: [Not Available / Calculated upon labeled data injection]
- Recall: [Not Available / Calculated upon labeled data injection]
- F1 Score: [Not Available / Calculated upon labeled data injection]
*(System calculates these metrics dynamically if a labeled dataset is supplied during training).*

---
## Slide 14: Limitations
- PCAP-based rather than continuous real-time monitoring.
- Detection depends on available volumetric traffic features.
- ML anomalies are not automatically confirmed attacks.
- Rule thresholds require manual network-specific tuning.
- Encrypted traffic limits deep Layer-7 inspection.
- Dataset quality intrinsically affects model performance.

---
## Slide 15: Future Scope (Not Currently Implemented)
- Real-time traffic capture
- Additional ML models
- More threat categories
- Online learning
- Enterprise SIEM integration
- Distributed monitoring
- Role-based authentication
- Cloud deployment
- Automated incident response

---
## Slide 16: Conclusion
**THANK YOU**

Questions?
