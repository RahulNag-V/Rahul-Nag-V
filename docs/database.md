# Database Schema

NetSentinel relies on a relational SQLite database (`netsentinel.db`) orchestrated by SQLAlchemy.

## Tables

### 1. `analysis_sessions`
**Table Purpose**: Tracks the overarching background job for a single PCAP upload.
**Important Fields**:
- `id` (Primary Key)
- `filename`: Original PCAP file name.
- `status`: Execution status (`PENDING`, `PROCESSING`, `COMPLETED`, `FAILED`).
- `total_flows`, `anomalous_flows`: Aggregate statistics.
- `created_at`: Timestamp.

### 2. `traffic_records`
**Table Purpose**: Stores the individual network flows parsed from a session.
**Important Fields**:
- `id` (Primary Key)
- `session_id` (Foreign Key -> `analysis_sessions.id`)
- `source_ip`, `destination_ip`
- `source_port`, `destination_port`
- `protocol`
- `flow_duration`, `packet_count`, `total_bytes`
- `prediction`: ML inference (`NORMAL` or `ANOMALY`).
- `risk_score`: Heuristic score (0-100).

### 3. `security_alerts`
**Table Purpose**: Stores actionable threat warnings generated when risk thresholds are exceeded.
**Important Fields**:
- `id` (Primary Key)
- `session_id` (Foreign Key -> `analysis_sessions.id`)
- `alert_type`: Classification of the threat (e.g. `PORT_SCAN`, `ANOMALY`).
- `severity`: Standardized rating (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`).
- `source_ip`, `destination_ip`
- `description`: Human-readable threat explanation.
- `status`: Tracking workflow (`NEW`, `REVIEWED`, `RESOLVED`).

## Entity-Relationship Diagram

```text
       AnalysisSession
             │
             ├── (1 to Many) ──────┐
             │                     │
             ▼                     ▼
       TrafficRecord         SecurityAlert
```
