# Features

NetSentinel offers comprehensive network monitoring and threat detection capabilities.

## Network Analysis
The core of the system relies on parsing raw packet captures (.pcap) and converting them into stateful flows.
- **PCAP parsing**: Rapidly ingests standard tcpdump/Wireshark packet captures.
- **Packet processing**: Strips headers and aggregates payload metadata.
- **Flow construction**: Connects disparate packets into bidirectional flows based on 5-tuple tracking.
- **Protocol analysis**: Automatically identifies TCP, UDP, and ICMP protocols.
- **Traffic statistics**: Calculates session duration, total bytes transferred, and packet transmission rates.

## Machine Learning
The system leverages unsupervised Machine Learning to detect zero-day or unknown anomalies.
- **Feature extraction**: Converts network statistics into continuous numerical features.
- **Preprocessing**: Scales features using standard score scaling to normalize variance.
- **Isolation Forest**: An ensemble anomaly detection model that isolates outliers rather than profiling normal traffic.
- **Anomaly score**: Outputs a continuous score representing how isolated a flow is.
- **Normal / Anomaly classification**: Hard boundary classification mapping flows to `-1` (Anomaly) or `1` (Normal).
- **Model evaluation**: Stores and presents precision and F1 scores when a labelled dataset is provided.

## Threat Detection
In tandem with ML, deterministic heuristic rules analyze traffic to detect known attacker behaviors.
- **Possible port-scan detection**: Identifies rapid sequential connection attempts across multiple destination ports on a single host.
- **Possible traffic-flood detection**: Identifies unusually high packet transmission rates indicative of DoS/DDoS conditions.
- **DNS anomaly detection**: Monitors excessive DNS traffic pointing to possible tunneling or exfiltration.
- **Rule-based analysis**: Configurable thresholds governing when a behavioral alert is triggered.

## Risk Scoring
A fusion engine that combines both ML and Heuristic insights.
- **Anomaly evidence** + **Threat-rule evidence** + **Severity**
- `↓`
- **Risk score** (0 to 100)
- `↓`
- **Risk level**: Categorizes the threat into `LOW`, `MEDIUM`, `HIGH`, or `CRITICAL`.

## Dashboard
A React-based web interface for analysts.
- **Traffic**: Explore a paginated list of all network flows parsed by the system.
- **Alerts**: Manage and review generated security alerts.
- **PCAP analysis**: Upload interface with live background processing status.
- **Analysis history**: View aggregate statistics of past upload sessions.
- **ML metrics**: Inspect the features and metadata of the active machine learning model.
