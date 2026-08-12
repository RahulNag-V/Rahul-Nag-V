# Speaker Notes

**Slide 1: Title**
- Say: "Good morning. My name is [Name], and I am presenting NetSentinel, an ML-Based Network Traffic Anomaly Detection system."
- Key: Keep it professional.

**Slide 2: Introduction**
- Say: "Network security is a massive challenge. NetSentinel automates the difficult parts of analysis."
- Key: Emphasize automation.

**Slide 3: Problem Statement**
- Say: "Analysts are overwhelmed by traffic, and static rules miss zero-day threats. We need a system that detects unknown anomalies."

**Slide 4: Objectives**
- Say: "Our goals were to parse PCAPs, construct flows, apply ML, apply threat rules, and display the results on a modern dashboard."

**Slide 5: Existing vs Proposed**
- Say: "Unlike traditional Wireshark analysis, NetSentinel provides automatic feature extraction and a centralized web visualization."

**Slide 6: Architecture**
- Say: "Data flows linearly from PCAP ingestion, through Scapy and Scikit-learn, into a FastAPI backend, and out to a React frontend."

**Slide 7: Network Analysis**
- Say: "We use Scapy to group raw packets into 5-tuple flows, giving us volumetric features without needing to decrypt payloads."

**Slide 8: ML Anomaly Detection**
- Say: "We chose the Isolation Forest because it's unsupervised. It isolates statistical outliers rather than trying to perfectly map every known attack."

**Slide 9: Threat Detection & Risk Scoring**
- Say: "Alongside ML, we have deterministic rules. The risk score (0-100) fuses these together to prioritize alerts."

**Slide 10: Technology Stack**
- Say: "The stack is fully modern: React on the frontend, FastAPI for speed on the backend, and Scikit-learn for AI."

**Slide 11: Dashboard**
- Say: "Here is a screenshot of our working system, displaying the active alerts and traffic metrics."

**Slide 12: Results**
- Say: "Our system successfully analyzed [X] flows and detected [Y] anomalies, generating actionable alerts."

**Slide 13: Limitations & Future Scope**
- Say: "We acknowledge the system is PCAP-based (offline). Future versions could include real-time live sniffing and Deep Learning."

**Slide 14: Conclusion**
- Say: "Thank you for your time. I am happy to answer any questions."
