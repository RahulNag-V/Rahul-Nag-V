# System Architecture

NetSentinel is designed as a modular, three-tier application (Frontend, Backend, ML Engine) connected via a REST API and a relational database.

## Architecture Diagram

```text
                     PCAP / Traffic
                           │
                           ▼
                  Network Analysis
                           │
                           ▼
                  Flow Construction
                           │
                           ▼
                  Feature Extraction
                           │
                           ▼
                  ML Anomaly Detection
                           │
                           ▼
                  Threat Detection
                           │
                           ▼
                     Risk Scoring
                           │
                           ▼
                     FastAPI API
                           │
                    ┌──────┴──────┐
                    ▼             ▼
                 SQLite       React UI
```

## Layer Responsibilities

1. **PCAP / Traffic**: The entry point. The system accepts standard `.pcap` or `.pcapng` files representing captured network traffic.
2. **Network Analysis & Flow Construction**: The backend uses Scapy to parse individual packets. It groups packets sharing the same 5-tuple (Source IP, Destination IP, Source Port, Destination Port, Protocol) into bidirectional network flows.
3. **Feature Extraction**: Flow statistics (duration, byte counts, packet sizes, transmission rates) are computed into numerical features for the ML model.
4. **ML Anomaly Detection**: The pre-trained Isolation Forest model scores each flow. Flows with high outlier profiles are flagged as anomalies.
5. **Threat Detection**: A deterministic rule engine scans for known attack signatures (e.g., DNS anomalies, port scans, traffic floods).
6. **Risk Scoring**: Findings from the ML Engine and Threat Detection engine are fused. A final severity score (Low, Medium, High, Critical) is assigned.
7. **FastAPI API & SQLite**: The results are stored persistently in SQLite and exposed to the frontend via a high-performance RESTful API using FastAPI.
8. **React UI**: A responsive, interactive dashboard allows administrators to visualize the analysis results, view alerts, and explore traffic metadata.
