# Chapter 4: Objectives

The primary objective of the NetSentinel project is to develop an automated network security analysis pipeline. The specifically implemented technical objectives include:

1. Analyze raw network traffic ingested from offline PCAP files.
2. Convert individual, stateless packets into stateful, bidirectional network flows.
3. Extract meaningful flow-level features (e.g., duration, byte counts, packet transmission rates).
4. Detect anomalous network behavior utilizing an unsupervised Machine Learning algorithm (Isolation Forest).
5. Identify possible suspicious traffic patterns using a deterministic threat rule engine.
6. Calculate a unified risk score based on combined evidence.
7. Store all analysis results persistently in a relational database.
8. Present the results, traffic records, and security alerts through an interactive, web-based dashboard.
