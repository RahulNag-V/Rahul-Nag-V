# NetSentinel Security Model

## Conceptual Hierarchy

NetSentinel implements a strict three-tier security model to prevent false positives and accurately communicate network health.

### 1. Network Traffic
Raw packet capture parsing generates summarized Flow metrics containing duration, byte counts, rate, and protocol fields.

### 2. ML Anomaly Detection (Isolation Forest)
The ML model serves purely as an anomaly detector. It identifies patterns that statistically deviate from the baseline dataset. 
- **Meaning**: The observed traffic is unusual according to the trained anomaly-detection model.
- **Limitation**: *NetSentinel identifies anomalous and potentially suspicious network behavior; it does not guarantee that every detected anomaly represents a confirmed cyberattack.* 

### 3. Threat Rule Analysis (Heuristics)
Explicit security rules examine flows or sessions for deterministic attack signatures (e.g. Port Scans, DNS Floods).
- **Meaning**: The observed traffic matches a suspicious pattern represented by an implemented rule.
- **Evidence**: Findings are justified by mathematically sound logic (e.g. X packets/sec threshold crossed).

### 4. Risk Assessment
The culmination of Anomalies and Threat Findings. 
- **Meaning**: The system's overall assessment of the observed suspicious behavior on a 0-100 scale.
- **Mapping**: LOW (0-29), MEDIUM (30-59), HIGH (60-79), CRITICAL (80-100).
