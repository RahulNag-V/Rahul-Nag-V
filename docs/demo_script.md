# Demonstration Script
**Duration**: ~5 to 10 minutes

## 1. Introduction (1 min)
- **Action**: Display the Dashboard UI.
- **Speech**: "Welcome to NetSentinel, an ML-based Network Traffic Anomaly Detection system. The objective of this project is to automate the difficult manual analysis of network traffic and flag suspicious behaviors using machine learning and threat heuristic rules."

## 2. PCAP Upload & Analysis (2 mins)
- **Action**: Navigate to the 'Analyze' tab.
- **Action**: Click 'Upload PCAP' and select `data/sample_pcaps/test_traffic.pcap`.
- **Speech**: "Here we simulate standard operation. I'm uploading a network capture file. The backend utilizes Scapy to construct bidirectional network flows out of raw packets, while an Isolation Forest model analyzes the extracted features in the background."

## 3. Traffic Exploration (1 min)
- **Action**: Navigate to the 'Traffic Explorer' tab.
- **Speech**: "These are the parsed flows. Notice the features extracted: duration, bytes, and packets per second. You can see the ML prediction column here, tagging flows as Normal or Anomaly."

## 4. Threat Detection & Alerts (2 mins)
- **Action**: Navigate to the 'Security Alerts' tab.
- **Speech**: "While the ML model looks for mathematical anomalies, our deterministic Threat Rule Engine looks for known behaviors. For instance, the system detected a possible port scan and a UDP flood within the synthetic PCAP, generating these actionable High-risk alerts."
- **Action**: Click into an alert and change the status to 'Reviewed'.
- **Speech**: "Administrators can manage the alert lifecycle directly from the dashboard."

## 5. Risk Scoring & ML Metrics (1 min)
- **Action**: Navigate to 'Analysis History' and then the 'Model Metrics' tab.
- **Speech**: "The final Risk Score is a fusion of the ML anomaly evidence and the heuristic severity. Under the hood, NetSentinel relies on an Unsupervised Isolation Forest model utilizing exactly these extracted features, ensuring the system can detect zero-day anomalies without requiring heavily labeled datasets."

## 6. Conclusion (1 min)
- **Speech**: "In conclusion, NetSentinel provides a robust, end-to-end framework starting from raw packets to actionable security alerts."
