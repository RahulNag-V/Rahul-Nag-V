# Project Contribution & Authorship

This document clarifies the original implementation efforts for the NetSentinel project.

## Existing / Reference Foundation
- **Libraries used**: Scapy for packet parsing, Scikit-Learn for ML algorithms, FastAPI for HTTP routing, React for UI rendering.
- **Algorithms**: Isolation Forest is a standard Scikit-Learn implementation.

## NetSentinel Implementation (Original Contributions)
The core originality of this project lies in the **integration and pipeline engineering**:

1. **Custom Network Flow Constructor**: Wrote the logic to convert disparate, stateless Scapy packets into stateful, bidirectional network flows based on 5-tuple tracking.
2. **Feature Engineering**: Built the extraction engine that calculates continuous statistical features (`bytes_per_second`, `average_packet_size`) strictly from PCAP files.
3. **ML Anomaly-Detection Pipeline**: Configured the unsupervised training loop, established strict data-leakage prevention (Fit-Transform isolation), and integrated inference into the live API.
4. **Threat-Rule Engine**: Implemented deterministic heuristic algorithms to detect specific signatures like port scans and UDP floods alongside the ML model.
5. **Risk Scoring System**: Designed the mathematical fusion algorithm that combines ML evidence and heuristic severity to output a normalized `0-100` risk score.
6. **Full-Stack Integration**: Engineered the FastAPI backend, SQLAlchemy ORM persistence layer, and the React/Vite dashboard to create a cohesive, presentation-ready product.
