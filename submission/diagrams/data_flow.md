# Data Flow Diagram

```text
User
 │
 │ Upload PCAP
 ▼
React Frontend
 │
 │ HTTP POST /api/analyze
 ▼
FastAPI
 │
 ▼
Analysis Service
 │
 ├── Network Analyzer (Scapy)
 │
 ├── ML Predictor (Scikit-learn)
 │
 └── Threat Engine (Heuristics)
 │
 ▼
Risk Result
 │
 ▼
SQLite
 │
 ▼
FastAPI
 │
 │ HTTP GET /api/dashboard
 ▼
React Dashboard
```
