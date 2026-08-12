# Future Scope

The following features and enhancements are **NOT IMPLEMENTED** in the current version of NetSentinel, but represent the logical next steps for evolving the system into an enterprise-grade solution:

1. **Real-time traffic monitoring**: Transitioning from offline PCAP analysis to live interface sniffing (e.g. `eth0` or `wlan0`) using a continuous pipeline.
2. **More attack classes**: Expanding the deterministic rule engine to cover ARP Spoofing, Slowloris, and SQL Injection payloads.
3. **Advanced ML models**: Utilizing Deep Learning (e.g., Autoencoders or LSTMs) to capture the temporal sequence of flows.
4. **Online learning**: Implementing a feedback loop where the ML model automatically updates its weights based on administrator alert resolutions.
5. **Distributed monitoring**: Deploying lightweight sensors across multiple network nodes that report back to a centralized NetSentinel server.
6. **Role-based authentication**: Adding user accounts, login systems, and permission levels (Admin, Analyst, Viewer).
7. **Cloud deployment**: Dockerizing the application and providing Kubernetes manifests for scalable cloud hosting.
8. **SIEM integration**: Exporting alerts via Syslog or Webhooks to external Security Information and Event Management (SIEM) systems like Splunk or ELK.
9. **Automated incident response**: Implementing active defense mechanisms (e.g. automatically blocking anomalous IP addresses at the firewall level).
