# Chapter 9: Methodology

The methodology of NetSentinel represents a linear data engineering and analysis pipeline:

1. **PCAP Ingestion**: The system accepts a packet capture file via an HTTP POST request.
2. **Packet Parsing**: Scapy reads the file, extracting Layer 3 (IP) and Layer 4 (TCP/UDP) headers.
3. **Flow Construction**: Packets are grouped by their 5-tuple to create bidirectional flows.
4. **Feature Engineering**: Flow duration, bytes, and packet counts are converted into continuous transmission rates.
5. **Preprocessing**: The features are standardized (zero mean, unit variance).
6. **Isolation Forest**: The ML model scores each flow for isolation/anomaly.
7. **Threat Rules**: Heuristic logic scans the flows for specific signatures.
8. **Risk Scoring**: Findings are mathematically fused into a 0-100 score.
9. **Persistence**: Results are committed to the SQLite relational database.
10. **Visualization**: The React application fetches and displays the data dynamically.
