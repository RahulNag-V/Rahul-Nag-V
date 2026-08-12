# NetSentinel API Contract

This document maps all frontend-used API endpoints to their actual request/response structures and frontend consumer components.

## Dashboard
### `GET /api/dashboard`
**Purpose**: Dashboard statistics
**Frontend Consumer**: `Dashboard.jsx`, `hooks/useDashboard.js`
**Request**: None
**Response (DashboardStatsResponse)**:
```json
{
  "total_flows": 1200,
  "normal_flows": 1100,
  "anomalous_flows": 100,
  "total_alerts": 15,
  "high_risk_alerts": 2,
  "medium_risk_alerts": 5,
  "low_risk_alerts": 8,
  "protocol_distribution": {
    "TCP": 800,
    "UDP": 400
  },
  "threat_distribution": {
    "Port Scan": 10,
    "Traffic Flood": 5
  }
}
```

## Analysis
### `POST /api/analyze`
**Purpose**: Upload and begin PCAP analysis
**Frontend Consumer**: `Analyze.jsx`, `services/api.js`
**Request**: `multipart/form-data` with `file` (UploadFile)
**Response (AnalysisUploadResponse)**:
```json
{
  "analysis_id": 1,
  "status": "PROCESSING",
  "filename": "sample.pcap",
  "total_flows": 0,
  "normal_flows": 0,
  "anomalous_flows": 0,
  "alert_count": 0
}
```

### `GET /api/analysis`
**Purpose**: Retrieve analysis session history
**Frontend Consumer**: `AnalysisHistory.jsx`, `hooks/useAnalysis.js`
**Request**: `?skip=0&limit=50`
**Response (List[AnalysisSessionResponse])**:
```json
[
  {
    "id": 1,
    "filename": "sample.pcap",
    "started_at": "2023-10-27T10:00:00Z",
    "completed_at": "2023-10-27T10:05:00Z",
    "total_packets": 5000,
    "total_bytes": 1024000,
    "total_flows": 120,
    "normal_flows": 100,
    "anomalous_flows": 20,
    "alert_count": 5,
    "status": "COMPLETED",
    "error_message": null,
    "created_at": "2023-10-27T10:00:00Z"
  }
]
```

### `GET /api/analysis/{analysis_id}`
**Purpose**: Retrieve details/status of a specific analysis session (polling)
**Frontend Consumer**: `Analyze.jsx`, `services/api.js`
**Request**: None
**Response (AnalysisSessionResponse)**: Same schema as items in `GET /api/analysis`

## Traffic
### `GET /api/traffic`
**Purpose**: Search and filter traffic records
**Frontend Consumer**: `Traffic.jsx`, `hooks/useTraffic.js`
**Request**: `?page=1&page_size=50&source_ip=192.168.1.1&destination_ip=10.0.0.1&protocol=TCP&prediction=ANOMALY`
**Response (PaginatedTrafficResponse)**:
```json
{
  "items": [
    {
      "id": 1,
      "analysis_session_id": 1,
      "timestamp": 1698401200.5,
      "source_ip": "192.168.1.5",
      "source_port": 54321,
      "destination_ip": "10.0.0.2",
      "destination_port": 80,
      "protocol": "TCP",
      "flow_duration": 1.5,
      "packet_count": 20,
      "total_bytes": 4096,
      "packets_per_second": 13.3,
      "bytes_per_second": 2730.6,
      "prediction": "ANOMALY",
      "anomaly_score": 0.85
    }
  ],
  "page": 1,
  "page_size": 50,
  "total": 100
}
```

### `GET /api/traffic/{traffic_id}`
**Purpose**: Retrieve details for a specific flow record
**Frontend Consumer**: `TrafficDetails.jsx`, `services/api.js`
**Request**: None
**Response (TrafficRecordResponse)**: Same schema as items in `GET /api/traffic`

## Alerts
### `GET /api/alerts`
**Purpose**: Search and filter security alerts
**Frontend Consumer**: `Alerts.jsx`, `hooks/useAlerts.js`
**Request**: `?page=1&page_size=50&severity=HIGH&status=OPEN&alert_type=Port+Scan`
**Response (PaginatedAlertResponse)**:
```json
{
  "items": [
    {
      "id": 1,
      "analysis_session_id": 1,
      "traffic_id": 12,
      "timestamp": 1698401205.5,
      "alert_type": "Port Scan",
      "rule_name": "Rapid Port Scanning",
      "source_ip": "192.168.1.5",
      "destination_ip": "10.0.0.2",
      "severity": "HIGH",
      "confidence": 0.95,
      "risk_score": 85,
      "risk_level": "HIGH",
      "status": "OPEN",
      "description": "Port scan detected from 192.168.1.5",
      "evidence": ["Accessed 50 ports in 2 seconds"],
      "created_at": "2023-10-27T10:05:00Z"
    }
  ],
  "page": 1,
  "page_size": 50,
  "total": 10
}
```

### `GET /api/alerts/{alert_id}`
**Purpose**: Retrieve specific alert details
**Frontend Consumer**: `AlertDetails.jsx`, `services/api.js`
**Request**: None
**Response (SecurityAlertResponse)**: Same schema as items in `GET /api/alerts`

### `PATCH /api/alerts/{alert_id}/status`
**Purpose**: Update the management status of a security alert
**Frontend Consumer**: `AlertDetails.jsx`, `services/api.js`
**Request (AlertStatusUpdate)**:
```json
{
  "status": "REVIEWED"
}
```
**Response (SecurityAlertResponse)**: Updated alert object

## Machine Learning
### `GET /api/model/metrics`
**Purpose**: Fetch evaluation metrics and configuration of the current active ML model
**Frontend Consumer**: `Model.jsx`, `services/api.js`
**Request**: None
**Response (ModelMetricsResponse)**:
```json
{
  "model_name": "IsolationForest",
  "model_type": "Unsupervised Anomaly Detection",
  "features": ["flow_duration", "packet_count"],
  "precision": 0.85,
  "recall": 0.70,
  "f1_score": 0.76,
  "confusion_matrix": {
    "tn": 15000,
    "fp": 400,
    "fn": 800,
    "tp": 1200
  }
}
```
