# NetSentinel - Viva Preparation Guide

This document contains honest, technically accurate answers to potential Viva questions based directly on the implemented architecture.

---

### Q1. What problem does the project solve?
**Answer:** Traditional Intrusion Detection Systems rely heavily on static signatures, meaning they miss zero-day (unknown) attacks. NetSentinel solves this by parsing network PCAPs into statistical flows and applying Unsupervised Machine Learning to catch novel statistical anomalies that bypass standard rules.

### Q2. Why did you choose this problem?
**Answer:** Network forensic analysis is highly manual. Security teams spend hours scrolling through Wireshark packets. I wanted to build a system that automates the translation of packets into higher-level "flows" and automatically highlights risky IPs visually.

### Q3. Why use Isolation Forest?
**Answer:** Isolation Forest is an unsupervised algorithm. It doesn't require labeled "attack" data to train, which is very hard to obtain for new threats. Instead, it isolates anomalies by measuring how "far" a data point is from the normal cluster. It's highly efficient for network flow statistics.

### Q4. What is a network flow?
**Answer:** While a packet is a single unit of data, a "flow" is a sequence of packets sharing the same 5-Tuple (Source IP, Destination IP, Source Port, Destination Port, Protocol) over a period of time. Our system extracts metrics like flow duration and total byte count from these flows.

### Q5. What is a PCAP?
**Answer:** PCAP stands for Packet Capture. It's a standard file format used by network tools like Wireshark or tcpdump to record network traffic.

### Q6. Why use FastAPI?
**Answer:** FastAPI is built for high-performance Python backends. It natively supports asynchronous execution (`async`/`await`), which is critical for our application because parsing PCAPs and running ML models can take several seconds and shouldn't block the API.

### Q7. What is the difference between an anomaly and an attack?
**Answer:** An anomaly is just a statistical outlier—for example, a server suddenly backing up 50GB of data at 2 AM is an anomaly, but it's not an attack. An attack is a malicious action. Our system states that anomalies require human review, whereas deterministic threat rules (like a port scan) are much closer to confirmed attacks.

### Q8. Can your system detect every cyberattack?
**Answer:** No. No system can. We are limited to what statistical network features can show. If an attacker uses a slow, "low and clear" encrypted connection that matches normal web traffic statistics, our ML model will not catch it.

### Q9. Why not Deep Learning?
**Answer:** Deep Learning requires massive amounts of heavily labeled training data and significant compute resources (GPUs). For the scope of this project, a lightweight Unsupervised algorithm (Isolation Forest) is far more appropriate and performant on standard hardware.

### Q10. How are false positives handled?
**Answer:** A false positive is when normal traffic is flagged as an anomaly. To mitigate alert fatigue, we decouple anomalies from security threats. An anomaly is logged for review, but the Risk Score only hits CRITICAL if a deterministic rule (like a Traffic Flood) *also* flags the same IP. Furthermore, the dashboard allows analysts to manually change an alert's status to "DISMISSED."

### Q11. What is actually original in your project?
**Answer:** The originality lies in the integration pipeline. I combined a raw packet parser (Scapy) with a scikit-learn ML pipeline, bounded it within an asynchronous REST backend (FastAPI), and built a responsive visualization layer (React). It acts as a unified platform rather than just a standalone Python ML script.

### Q12. What are the limitations?
**Answer:** The primary limitation is that it analyzes static `.pcap` files offline rather than monitoring a live network interface in real-time. Also, heavy payload encryption prevents us from doing deep packet signature matching.
