# Live Demonstration Script (5 Minutes)

1. **Open Dashboard**: Start on the main overview screen. Explain the KPI cards (Total Flows, Anomalous Flows, Alerts).
2. **Navigate to Analyze**: Click the 'Analyze' tab.
3. **Upload PCAP**: Select `data/sample_pcaps/test_traffic.pcap` and click analyze.
4. **Explain Processing**: "The backend is currently using Scapy to reconstruct the raw packets into flows, extracting features, and passing them to our ML model."
5. **Show Result**: Once completed, note the summary numbers.
6. **Open Traffic**: Navigate to 'Traffic Explorer'.
7. **Filter Anomalies**: Click the 'Prediction' filter and select 'Anomaly'. "Here we see the specific flows the Isolation Forest flagged as outliers."
8. **Open Suspicious Flow**: Click a flow to show the exact extracted features (bytes, duration).
9. **Open Security Alerts**: Navigate to the Alerts tab.
10. **Explain Threat Evidence**: "Here the deterministic rules fired. It found a port scan."
11. **Explain Risk Score**: "Because it matched a rule and the ML flagged it, the Risk Score is CRITICAL (80+)."
12. **Change Status**: Click an alert and mark it as 'Reviewed' to show full-stack DB persistence.
13. **Open Analysis History**: Show the audit log of all previous sessions.
14. **Return to Dashboard**: Verify the dashboard statistics updated to reflect the new upload.
