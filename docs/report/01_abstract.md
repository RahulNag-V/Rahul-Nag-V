# Chapter 1: Abstract

**Abstract**
The rapid growth of network traffic complexity has rendered traditional, manual cybersecurity monitoring increasingly obsolete. Network administrators require automated systems capable of discerning malicious activities hidden within massive volumes of benign traffic. This project proposes *NetSentinel*, an ML-Based Network Traffic Anomaly Detection & Security Monitoring System designed to automate flow-level analysis and threat identification. 

The methodology involves ingesting raw Packet Capture (PCAP) files, parsing packets, and constructing stateful bidirectional network flows. Utilizing extracted volumetric features, an unsupervised Isolation Forest machine learning model is deployed to identify statistical anomalies indicative of zero-day threats. Concurrently, a deterministic threat engine evaluates the traffic against known heuristic signatures such as port scans and traffic floods. The system fuses these findings to calculate a unified risk score.

NetSentinel is engineered as a robust three-tier application, integrating a FastAPI backend, an SQLite relational database, and a responsive React web dashboard. The results demonstrate that combining unsupervised machine learning with deterministic heuristics provides a highly effective, interpretable framework for network security analysis. Limitations include the reliance on volumetric features due to encrypted traffic and the offline nature of PCAP processing, with real-time analysis reserved for future scope.
