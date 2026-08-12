# Chapter 8: System Architecture

NetSentinel follows a modular, three-tier architecture ensuring a strict separation of concerns.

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
                  Feature Engineering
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

The data flows sequentially: raw PCAPs are ingested by the backend, parsed into flows, enriched with ML predictions, evaluated by the threat engine, persisted in SQLite, and finally served to the React frontend via RESTful APIs.
