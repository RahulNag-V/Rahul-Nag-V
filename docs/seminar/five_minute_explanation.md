# Five-Minute Technical Explanation

## 1. Problem
Traditional signature-based IDS tools fail to catch zero-day attacks, and manual packet analysis is unscalable. We need a hybrid approach.

## 2. Architecture
NetSentinel is a 3-tier architecture. A data processing pipeline feeds into a FastAPI backend, utilizing an SQLite database, and presented by a React/Vite frontend.

## 3. Network Processing
We utilize `Scapy` to parse offline `.pcap` files. Because packets are stateless, we group them into bidirectional flows by tracking their 5-tuple (Source/Dest IP, Source/Dest Port, Protocol). We calculate aggregate statistics like `bytes_per_second` and `flow_duration`.

## 4. ML Pipeline
These continuous features are scaled and fed into an `IsolationForest`. We use this unsupervised model because it inherently isolates anomalies by partitioning data, making it perfect for detecting novel network behaviors without requiring massive, labeled attack datasets.

## 5. Threat Detection
Concurrently, the flow is passed to heuristic rules. We track connection attempts over time windows to flag `PORT_SCAN`, `TRAFFIC_FLOOD`, and `DNS_ANOMALY`.

## 6. Risk Scoring
The results are fused. An ML anomaly provides a base score of 30, and heuristic rules add severity-based points. The final score is capped at 100, mapped to LOW, MEDIUM, HIGH, or CRITICAL.

## 7. Backend
Built on `FastAPI`, it provides high-performance asynchronous REST endpoints.

## 8. Database
We use `SQLite` with `SQLAlchemy` ORM, modeling Analysis Sessions (the upload job), Traffic Records (individual flows), and Security Alerts (the final threats).

## 9. Frontend
A `React` application utilizing `Tailwind CSS` for styling and `Recharts` for visualizations. It consumes the API to render paginated traffic tables and alert workflows.

## 10. Demo Flow
The user uploads a PCAP on the dashboard, the backend processes it, and the user can immediately filter the results, view the ML predictions, and resolve active alerts.
