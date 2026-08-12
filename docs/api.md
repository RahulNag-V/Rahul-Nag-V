# API Documentation

The backend exposes a FastAPI REST application running natively on `http://localhost:8000`.

## Endpoints

### Dashboard
- **GET `/api/dashboard`**
  - **Purpose**: Fetches aggregate statistics for the dashboard UI.
  - **Response**: `{ total_flows, active_alerts, high_risk_alerts }`

### Traffic
- **GET `/api/traffic`**
  - **Purpose**: Retrieve paginated list of all parsed network flows.
  - **Request Params**: `skip` (int), `limit` (int)
  - **Response**: Paginated array of `TrafficRecord` objects.
- **GET `/api/traffic/{id}`**
  - **Purpose**: Fetch details for a specific flow.
  - **Possible errors**: `404 Not Found`.

### Alerts
- **GET `/api/alerts`**
  - **Purpose**: Retrieve paginated list of security alerts.
  - **Response**: Paginated array of `SecurityAlert` objects.
- **GET `/api/alerts/{id}`**
  - **Purpose**: Fetch details for a specific alert.
- **PATCH `/api/alerts/{id}/status`**
  - **Purpose**: Acknowledge or resolve an alert.
  - **Request Body**: `{ status: "REVIEWED" | "RESOLVED" }`

### Analysis
- **POST `/api/analyze`**
  - **Purpose**: Upload a PCAP file and trigger background analysis.
  - **Request**: `multipart/form-data` containing a `file`.
  - **Response**: `{ analysis_id, status }`
  - **Possible errors**: `400 Bad Request` (Invalid file type).
- **GET `/api/analysis`**
  - **Purpose**: Fetch history of all analysis sessions.
  - **Response**: Array of `AnalysisSession` objects.
- **GET `/api/analysis/{id}`**
  - **Purpose**: Get live status and statistics of a specific session.

### Model
- **GET `/api/model/metrics`**
  - **Purpose**: Fetch information about the underlying Isolation Forest ML model.
  - **Response**: `{ model, version, features, dataset, ... }`
