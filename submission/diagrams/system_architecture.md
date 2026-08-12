# System Architecture

```text
                 PCAP FILE
                    │
                    ▼
          ┌──────────────────┐
          │ Network Analysis │
          └────────┬─────────┘
                   │
                   ▼
          ┌──────────────────┐
          │ Flow Construction│
          └────────┬─────────┘
                   │
                   ▼
          ┌──────────────────┐
          │ Feature Extraction│
          └────────┬─────────┘
                   │
                   ▼
          ┌──────────────────┐
          │  ML Detection    │
          │ Isolation Forest │
          └────────┬─────────┘
                   │
                   ▼
          ┌──────────────────┐
          │ Threat Detection │
          └────────┬─────────┘
                   │
                   ▼
          ┌──────────────────┐
          │   Risk Scoring   │
          └────────┬─────────┘
                   │
                   ▼
          ┌──────────────────┐
          │    FastAPI       │
          └────────┬─────────┘
                   │
             ┌─────┴─────┐
             ▼           ▼
          SQLite       React
                        Dashboard
```
