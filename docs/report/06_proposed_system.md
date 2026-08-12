# Chapter 6: Proposed System

To address the limitations of the existing systems, the proposed system, **NetSentinel**, offers an integrated, automated pipeline.

### Features of the Proposed System:
- **Automated PCAP Analysis**: Ingests files directly via a web interface and processes them asynchronously.
- **Flow-Level Feature Extraction**: Automatically groups packets and calculates mathematical features.
- **ML-Based Anomaly Detection**: Employs an Isolation Forest model to catch unknown behavioral outliers.
- **Rule-Based Threat Analysis**: Scans for known attack vectors like Port Scans and DoS floods.
- **Risk Scoring**: Fuses ML and heuristic data into a priority metric (LOW to CRITICAL).
- **Centralized Dashboard**: A React-based UI providing traffic exploration, alert management, and historical session tracking.
