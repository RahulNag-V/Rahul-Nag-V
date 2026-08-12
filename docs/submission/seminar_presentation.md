# NetSentinel - Seminar Presentation & Speaker Notes

This document provides a 13-slide structure for the college seminar presentation, alongside the exact speaker notes to hit the 45-second per slide timing.

---

## Slide 1: Title
**Content:**
- NetSentinel: ML-Based Network Traffic Anomaly Detection & Security Monitoring System
- Your Name, Guide Name

**Speaker Notes:**
> "Good morning. My project is NetSentinel, a hybrid security monitoring system that bridges the gap between traditional rule-based firewalls and modern machine learning."

---

## Slide 2: Problem Statement
**Content:**
- Traditional firewalls rely purely on static signatures.
- Zero-day attacks slip past them.
- Manual PCAP inspection in Wireshark takes hours.

**Speaker Notes:**
> "Currently, if an attacker uses a brand-new 'zero-day' exploit, traditional signature-based Intrusion Detection Systems won't catch it. Furthermore, reading raw packet captures to investigate threats is highly manual and overwhelming."

---

## Slide 3: Motivation & Objectives
**Content:**
- Automate PCAP-to-Flow conversion.
- Implement an Unsupervised ML anomaly detector.
- Implement a deterministic threat engine.
- Visualize risk in a React Dashboard.

**Speaker Notes:**
> "Our objective is to automate this forensic process. We parse raw network data, extract statistical features, run it through both a deterministic threat engine and an unsupervised machine learning model, and display actionable intelligence on a dashboard."

---

## Slide 4: Existing System vs. Proposed System
**Content:**
- *Existing:* Wireshark (Manual), Snort (Signature-only).
- *Proposed:* NetSentinel (Hybrid signature + ML anomalies, Automated Web UI).

**Speaker Notes:**
> "Unlike Wireshark which just shows packets, or Snort which requires strict rules, NetSentinel operates on a hybrid architecture. It flags known threats using rules, but relies on statistical ML models to catch unknown deviations."

---

## Slide 5: Architecture
**Content:**
- Flowchart image (PCAP -> Backend -> Network Analysis -> ML & Threat Engine -> Database -> React UI).

**Speaker Notes:**
> "Here is our architecture. A PCAP is uploaded via our React UI to the FastAPI backend. It's routed to the Network Analysis module which extracts flow statistics. These flow stats are pushed to both the Threat Engine and the ML Engine. Finally, the Risk Engine correlates the results into the database."

---

## Slide 6: Network Analysis
**Content:**
- Packet vs Flow.
- Grouping by 5-Tuple (Src/Dst IP, Ports, Protocol).
- Extraction: Duration, Bytes, Packet Rate.

**Speaker Notes:**
> "To do ML, we can't look at single packets. We reconstruct flows using the 5-Tuple. We measure how long the flow lasted, how many bytes were sent, and the packet transmission rate."

---

## Slide 7: Machine Learning
**Content:**
- Algorithm: Isolation Forest
- Type: Unsupervised Anomaly Detection
- Advantage: Does not need labeled attack data.

**Speaker Notes:**
> "For our AI layer, we chose Isolation Forest. It is an unsupervised model. This is crucial because we don't always have labeled data for new attacks. Isolation forest simply isolates statistical outliers—acting as our anomaly detector."

---

## Slide 8: Threat Detection & Risk Scoring
**Content:**
- Deterministic rules: Port Scan, Traffic Flood, DNS Anomaly.
- Risk Engine logic: CRITICAL (ML + Threat Match), HIGH (Threat Match), MEDIUM (ML Anomaly).

**Speaker Notes:**
> "Anomalies aren't always attacks. That's why we have a deterministic threat engine. We built rules for Port Scans and Traffic Floods. If our ML model and our Threat Engine flag the same IP address, our Risk Engine scales the severity to CRITICAL."

---

## Slide 9: Technology Stack
**Content:**
- Python, FastAPI, Scikit-Learn, Scapy.
- React, Vite, TailwindCSS.
- SQLite, SQLAlchemy.

**Speaker Notes:**
> "The system was built using Python for the backend and ML components, leveraging Scapy and Scikit-Learn. The frontend is a modern React application styled with Tailwind, communicating via REST APIs."

---

## Slide 10: Dashboard UI
**Content:**
- Screenshot: Main Dashboard and Analysis Upload.

**Speaker Notes:**
> "This is our user interface. It abstracts all the complex network engineering into high-level KPI cards, showing total flows processed, alert counts, and recent PCAP analysis sessions."

---

## Slide 11: Results & Evaluation
**Content:**
- End-to-End processing time: ~16 seconds per PCAP block.
- Accurate flow mapping.
- Confusion Matrix output.

**Speaker Notes:**
> "In testing, the full pipeline processes a sample PCAP in under 20 seconds. The Isolation Forest successfully outputs matrix metrics, creating distinct bounds between normal and anomalous traffic."

---

## Slide 12: Limitations & Future Scope
**Content:**
- Limitations: PCAP-based (not inline real-time), encrypted payload blindness.
- Future: SIEM integration, Deep Learning, Live interface (DPDK).

**Speaker Notes:**
> "Currently, this is a forensic tool analyzing static PCAPs rather than live interfaces. Deep packet inspection is also limited by encryption. In the future, this could be upgraded to hook into a live network interface and integrated into a corporate SIEM."

---

## Slide 13: Conclusion
**Content:**
- Successfully bridges forensic analysis with automated Machine Learning.
- Questions?

**Speaker Notes:**
> "To conclude, NetSentinel proves that combining unsupervised machine learning with traditional heuristic rules creates a much more robust and user-friendly security analysis platform. Thank you, I am open to questions."
