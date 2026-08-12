# Database ER Diagram

```text
┌─────────────────────┐
│ AnalysisSession     │
├─────────────────────┤
│ id (PK)             │
│ filename            │
│ started_at          │
│ completed_at        │
│ status              │
│ total_flows         │
│ alert_count         │
└──────────┬──────────┘
           │
      ┌────┴─────┐
      │          │
      ▼          ▼
┌────────────┐ ┌────────────────┐
│TrafficRecord│ │SecurityAlert   │
├────────────┤ ├────────────────┤
│id (PK)     │ │id (PK)         │
│session_id  │ │session_id      │
│flow_id     │ │alert_type      │
│source_ip   │ │severity        │
│dest_ip     │ │risk_score      │
│protocol    │ │risk_level      │
│prediction  │ │status          │
│score       │ │evidence        │
└────────────┘ └────────────────┘
```
