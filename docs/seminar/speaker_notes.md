# Speaker Notes

**Slide 1: Title**
- Say: "Good morning. My name is [Name], and I am presenting NetSentinel, an ML-Based Network Traffic Anomaly Detection & Security Monitoring System."
- Key: Introduce the full title clearly.

**Slide 2: Problem Statement**
- Say: "Modern networks are massive. Manually analyzing every packet is impossible, meaning subtle suspicious traffic is easily overlooked. We need automated systems."
- Key: Justify the project's existence.

**Slide 3: Motivation**
- Say: "To solve this, we combined Machine Learning for unknown anomalies and Rule-based heuristics for known threats, presenting the fused results on an intuitive dashboard."
- Key: ML + Rules = Better context.

**Slide 4: Objectives**
- Say: "Our objectives are to analyze PCAP files, construct flows, extract features, apply ML and heuristic rules, score the risk, and display it via React."
- Key: Focus only on what we actually built.

**Slide 5: Existing vs Proposed**
- Say: "Unlike traditional manual inspection, NetSentinel automates flow feature extraction and provides centralized visualization."
- Key: Automation and visualization are the main upgrades.

**Slide 6: System Architecture**
- Say: "Our pipeline starts with PCAP ingestion, moves through flow construction and feature engineering, hits the ML and Threat engines, calculates a risk score, and is served by FastAPI to React."
- Key: Show the linear data flow.

**Slide 7: Network Analysis**
- Say: "We use Python's Scapy to reconstruct raw packets into bidirectional flows, extracting crucial statistics like bytes-per-second without needing deep payload inspection."
- Follow-up: "Why not payload?" -> "Encrypted traffic renders payload inspection mostly useless."

**Slide 8: Machine Learning**
- Say: "We extract features, scale them, and pass them to an Unsupervised Isolation Forest. We chose this because it excels at finding outliers without needing a perfectly labeled dataset of every attack."
- Key: Unsupervised learning for zero-days.

**Slide 9: Threat Detection**
- Say: "Alongside ML, we check for known signatures like Port Scans and Traffic Floods using deterministic rules. This provides hard evidence when rules trigger."

**Slide 10: Risk Scoring**
- Say: "The risk score (0-100) fuses ML and Heuristic evidence. It is a prioritization metric, not a mathematical probability that an attack occurred."
- Key: Explicitly state it's not a probability.

**Slide 11: Backend & Database**
- Say: "We use FastAPI and SQLite for a lightweight, extremely fast backend, managed by SQLAlchemy ORM."

**Slide 12: Dashboard**
- Say: "This is our React dashboard, offering views for active alerts, traffic exploration, and analysis history."

**Slide 13: Results**
- Say: "The system dynamically evaluates itself when labeled data is provided during training. For our standard unsupervised run, it successfully parsed [X] flows and flagged [Y] anomalies."

**Slide 14: Limitations**
- Say: "We acknowledge that ML anomalies aren't guaranteed attacks, encrypted payloads limit our visibility, and our thresholds require tuning."
- Key: Honesty is academically defensible.

**Slide 15: Future Scope**
- Say: "In the future, this could be upgraded with real-time live sniffing, Deep Learning sequence models, and SIEM integration."
