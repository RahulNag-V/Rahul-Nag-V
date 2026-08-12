# General Viva Questions

**Q: What is NetSentinel?**
A: It is an automated network security analysis system that parses network packet captures, extracts statistical flow features, and detects anomalous or suspicious behavior using a combination of Unsupervised Machine Learning and heuristic rules.

**Q: Why did you choose this project?**
A: Because modern networks are too large for manual inspection. I wanted to apply Machine Learning to a real-world cybersecurity problem while building a full-stack engineering solution.

**Q: What problem does it solve?**
A: It automates the discovery of hidden anomalies and known threats that might bypass static signature-based tools or overwhelm human analysts.

**Q: What is the main contribution?**
A: Integrating network flow reconstruction, unsupervised ML anomaly detection, heuristic threat rules, and a final risk scoring fusion algorithm into a cohesive, production-ready web application.

**Q: What are the inputs and outputs?**
A: Input: Raw PCAP files. Output: A visual dashboard of analyzed flows, categorized anomalies, security alerts, and a fused Risk Score.

**Q: What technologies did you use?**
A: Python, FastAPI, Scapy, Scikit-learn (Isolation Forest), SQLite, React, Vite, Tailwind CSS.

**Q: What is the architecture?**
A: A 3-tier architecture: React Frontend -> FastAPI REST Backend (coordinating Scapy processing and ML inference) -> SQLite Database.

**Q: What are the limitations?**
A: It analyzes offline PCAPs (not real-time), relies on volumetric features (can't inspect encrypted payloads deeply), and ML anomalies are statistical outliers, not guaranteed confirmed attacks.

**Q: What would you improve in the next version?**
A: Implement real-time live network interface sniffing, add more heuristic threat categories, and support export to enterprise SIEMs.
