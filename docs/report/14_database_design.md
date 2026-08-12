# Chapter 14: Database Design

NetSentinel utilizes SQLite managed via the SQLAlchemy ORM for relational persistence.

### Core Entities
1. **AnalysisSession**: Represents a single PCAP upload job. Stores metadata like total flows, normal/anomalous counts, and execution status.
2. **TrafficRecord**: Represents an individual network flow. Links to an AnalysisSession via a foreign key. Stores IP addresses, ports, extracted features, and the ML prediction.
3. **SecurityAlert**: Represents a generated threat. Links to an AnalysisSession. Stores the threat type, severity, evidence, and workflow status (e.g., OPEN, REVIEWED).

This normalized design allows the frontend to efficiently query aggregate statistics and paginate through massive traffic logs.
