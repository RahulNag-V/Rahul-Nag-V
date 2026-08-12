# Viva Questions & Answers

## General
**Q: What is NetSentinel?**
A: It is an automated network security analysis system that parses network packet captures, extracts statistical flow features, and detects anomalous or suspicious behavior using a combination of Unsupervised Machine Learning and heuristic rules.

**Q: What problem does it solve?**
A: Traditional monitoring tools require overwhelming manual analysis and rely solely on static signatures. NetSentinel automates the discovery of hidden anomalies that might bypass static rules.

**Q: What is the main contribution?**
A: Building an end-to-end pipeline that fuses Machine Learning (Isolation Forest) with deterministic threat rules to calculate a unified risk score, exposed through a modern web dashboard.

## Networking
**Q: What is a network packet?**
A: A formatted unit of data carried by a packet-switched network, consisting of control information (headers) and user data (payload).

**Q: What is a network flow?**
A: A sequence of packets sharing the same 5-tuple (Source IP, Dest IP, Source Port, Dest Port, Protocol) occurring within a specific time window.

**Q: TCP vs UDP?**
A: TCP is connection-oriented and guarantees delivery (e.g., HTTP). UDP is connectionless, faster, but does not guarantee delivery (e.g., DNS, Video Streaming).

**Q: What is a PCAP file?**
A: A Packet Capture file containing raw network traffic intercepted from a network interface.

**Q: What is Wireshark/Tshark?**
A: Tools used to capture and interactively analyze network traffic. Scapy acts similarly in our Python backend.

## Machine Learning
**Q: What is anomaly detection?**
A: Identifying rare items, events, or observations which raise suspicions by differing significantly from the majority of the data.

**Q: Why Isolation Forest?**
A: It is an unsupervised algorithm that is highly efficient for high-dimensional data. Instead of profiling normal behavior, it explicitly isolates anomalies by randomly partitioning data, making it well-suited for zero-day network threats without requiring heavily labeled datasets.

**Q: What is a feature?**
A: A measurable property or characteristic of a phenomenon being observed (e.g., total bytes transferred in a flow).

**Q: What is data leakage?**
A: When information from outside the training dataset is used to create the model (e.g., fitting scaling parameters on the test set), leading to overly optimistic performance estimates.

## Cybersecurity
**Q: What is port scanning?**
A: An attacker sending requests to a range of server ports on a host to find active, vulnerable services.

**Q: What is traffic flooding?**
A: A Denial of Service (DoS) technique where an attacker sends a massive volume of packets to overwhelm a target's resources.

**Q: Difference between anomaly and attack?**
A: An anomaly is simply a statistical outlier. An attack is a malicious anomaly with intent to harm. Not all anomalies are attacks, and not all attacks are anomalous.

**Q: What is risk scoring?**
A: Fusing multiple pieces of evidence (ML anomaly prediction + specific threat rules) into a single, quantifiable metric to help administrators prioritize investigations.

## Backend
**Q: Why FastAPI?**
A: It is a modern, high-performance web framework for Python based on standard Python type hints, offering excellent asynchronous support and automatic API documentation.

**Q: What is REST?**
A: Representational State Transfer. An architectural style for designing networked applications, using standard HTTP methods (GET, POST, PATCH).

**Q: Why SQLite?**
A: It is a lightweight, serverless relational database perfect for local analysis tools, requiring no separate database server setup.

## Frontend
**Q: Why React?**
A: A robust JavaScript library for building component-based, interactive user interfaces efficiently using a virtual DOM.

**Q: Why API separation?**
A: Decoupling the frontend (React) and backend (FastAPI) ensures the system is modular, scalable, and allows the backend to be consumed by other clients (e.g., a CLI tool) in the future.
