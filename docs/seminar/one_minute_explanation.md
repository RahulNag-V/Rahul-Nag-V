# One-Minute Project Explanation

**Problem:** Modern network administrators are overwhelmed by massive amounts of traffic, making it incredibly difficult to manually spot subtle cyber threats or unusual behavior hidden in normal data.

**Solution:** I built NetSentinel, an automated system that parses network traffic and visually flags threats.

**Technology:** It ingests PCAP files, groups raw packets into bidirectional flows using Scapy, and extracts statistical features like transmission rates.

**ML & Threat Detection:** An unsupervised Isolation Forest machine learning model identifies statistical outliers (zero-day anomalies), while a deterministic rule engine looks for known behaviors like port scans. 

**Result:** The system fuses these findings into a unified Risk Score (0-100) and presents actionable security alerts on a fast, modern React dashboard powered by a FastAPI backend.
