import os

# Port Scan Thresholds
PORT_SCAN_UNIQUE_PORT_THRESHOLD = 5
PORT_SCAN_TIME_WINDOW = 60.0  # seconds

# Traffic Flood Thresholds
TRAFFIC_FLOOD_PACKET_RATE_THRESHOLD = 1000.0  # packets per second
TRAFFIC_FLOOD_BYTE_RATE_THRESHOLD = 1000000.0 # bytes per second

# DNS Anomaly Thresholds
DNS_REQUEST_RATE_THRESHOLD = 50.0  # packets per second for DNS traffic

# Risk Scoring Ranges
# LOW: 0 - 29
# MEDIUM: 30 - 59
# HIGH: 60 - 79
# CRITICAL: 80 - 100
LOW_RISK_MAX = 29
MEDIUM_RISK_MAX = 59
HIGH_RISK_MAX = 79
CRITICAL_RISK_MAX = 100

# Base Risk Scores
ML_ANOMALY_BASE_SCORE = 30
THREAT_SEVERITY_SCORES = {
    "LOW": 10,
    "MEDIUM": 20,
    "HIGH": 30,
    "CRITICAL": 50
}
