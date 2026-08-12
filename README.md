# NetSentinel — ML-Based Network Traffic Anomaly Detection & Security Monitoring System

NetSentinel uses a state-of-the-art Isolation Forest model to detect network anomalies in real-time. The system automatically parses PCAP files, extracts key behavioral features, and identifies potential security threats with high accuracy.

## Authentication
- **Authentication System**: Clerk
- **Public Website**: Accessible without login
- **Application**: Authentication required for access
- **Backend API**: Protected API access using verified Clerk JWT authentication

## 🚀 Key Features

A network-security analysis system that processes network traffic, extracts flow-level features, detects anomalous behavior using machine learning, identifies possible suspicious patterns using security rules, calculates risk levels, and visualizes the results on a React dashboard.

## Overview

NetSentinel is a full-stack application designed to automatically parse raw PCAP (Packet Capture) files, reconstruct network flows, and evaluate those flows for malicious activity. It utilizes an Unsupervised Machine Learning approach (Isolation Forest) alongside a deterministic Threat Engine to score and visualize network risk.

## Problem Statement

Traditional IDS systems rely purely on deterministic signatures that fail against novel zero-day attacks. NetSentinel bridges the gap by providing a hybrid architecture: it uses strict rule-based analysis to flag known threats (like Port Scans and DoS Floods) and pairs it with anomaly detection to highlight statistically unusual flows that might bypass traditional rules.

## Architecture

```
PCAP
 ↓
Upload Validation
 ↓
Analysis Session
 ↓
Network Analysis
 ↓
Flow Construction
 ↓
Feature Extraction
 ↓
ML Inference
 ↓
Threat Engine
 ↓
Risk Engine
 ↓
Database
 ↓
FastAPI
 ↓
React Dashboard
```

## Technology Stack

**Frontend:**
- React (18.x)
- Vite
- Tailwind CSS
- Recharts (for Dashboard visualization)

**Backend:**
- FastAPI
- Python 3.14+
- Pydantic

**Database:**
- SQLite
- SQLAlchemy

**Network Analysis:**
- Scapy (Network parsing)

**Machine Learning:**
- scikit-learn
- Isolation Forest
- joblib

## Project Structure

```
NetSentinel/
├── backend/            # FastAPI application, Database models, Routers
├── frontend/           # React dashboard application
├── ml_engine/          # Feature extraction, Model training, Preprocessing
├── data/               # SQLite database, Uploads, Sample PCAPs
├── docs/               # Architecture, API Contracts, Test Reports
├── scripts/            # Dataset generation, utilities
├── .env.example        # Environment variable template
├── requirements.txt    # Python dependencies
└── package.json        # Node.js dependencies
```

## Installation

### 1. Backend

Navigate to the backend directory and set up the Python virtual environment:
```bash
python -m venv venv
.\venv\Scripts\activate   # Windows
# source venv/bin/activate # Linux/Mac

pip install -r requirements.txt
```

### 2. Frontend

Navigate to the frontend directory and install Node dependencies:
```bash
cd frontend
npm ci
```

## Configuration

Copy `.env.example` to `.env` in the root folder:

```ini
DATABASE_URL=sqlite:///./data/netsentinel.db
UPLOAD_DIR=./data/uploads
MODEL_PATH=./ml_engine/models/IsolationForest.joblib
```

> The application will initialize a new database automatically on the first run.

## Using the Application (Running Locally)

**1. Start the Backend:**
```bash
.\venv\Scripts\python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000
```
API Documentation is available at `http://localhost:8000/docs`.

**2. Start the Frontend:**
```bash
cd frontend
npm run dev
```
The application will launch on `http://localhost:5173`.

## Demonstration Flow
1. Start backend and frontend.
2. Open the dashboard at `http://localhost:5173`.
3. Navigate to **Analysis**.
4. Upload a sample PCAP from `data/sample_pcaps/`.
5. Wait for the `COMPLETED` status.
6. Inspect generated **Traffic** flows and **Security Alerts**.
7. Navigate to **ML Metrics** to observe model performance.

## ML Pipeline

The Machine Learning subsystem operates strictly on network flow statistics (e.g., flow duration, total bytes, packets per second). The model uses an **Isolation Forest** to determine normal cluster boundaries. Flows falling outside these boundaries are flagged as anomalies.

*Note: ML anomalies denote statistical outliers, not necessarily confirmed cyberattacks.*

## Threat Detection

The deterministic Threat Engine supplements the ML model. It includes heuristic rules such as:
- **DNS Anomaly**: Flags unusual DNS query ratios.
- **Port Scan**: Flags rapid sequential connection attempts across multiple ports.
- **Traffic Flood**: Flags abnormally high packet-per-second volumetric flows.

Alerts are mapped to Risk Scores (CRITICAL, HIGH, MEDIUM, LOW) based on matching confidence and severity.

## Testing

NetSentinel is tested using `pytest`.
To run the automated suite:
```bash
.\venv\Scripts\python -m pytest
```

*(Current Coverage: 39/39 passing unit and integration tests across Backend, ML, and Network layers).*

## Limitations

- **PCAP-Based Analysis**: This is a forensic tool analyzing static `.pcap` files, not a real-time inline monitoring system.
- **Encrypted Traffic**: Deep Packet Inspection (DPI) is limited on encrypted payloads.
- **Model Confidence**: The ML model identifies statistical anomalies; these are not confirmed attacks and require human review.
- **Academic Scope**: This is a college mini-project, not a replacement for enterprise SIEM/IDS infrastructure.

## Future Scope
*NOT CURRENTLY IMPLEMENTED*
- Real-time traffic capture interfaces.
- Online learning for the ML model to adapt without manual retraining.
- SIEM integration for centralized alert logging.
- Deep Learning (Neural Networks) for payload classification.
