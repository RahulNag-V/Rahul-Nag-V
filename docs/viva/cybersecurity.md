# Cybersecurity Viva Questions

**Q: What is a port scan?**
A: An attacker sending requests to a range of server ports on a host to find active, vulnerable services.

**Q: What is a traffic flood?**
A: A Denial of Service (DoS) technique where an attacker sends a massive volume of packets to overwhelm a target's resources.

**Q: What is a DNS anomaly?**
A: Excessive DNS traffic, which may indicate DNS tunneling (bypassing firewalls) or data exfiltration.

**Q: What is the difference between an anomaly and an attack?**
A: An anomaly is a statistical outlier. An attack is a malicious anomaly with intent to harm. Not all anomalies are attacks.

**Q: Can ML prove that an attack occurred?**
A: No. ML provides statistical evidence of abnormal behavior. Confirmation usually requires heuristic context or human analysis.

**Q: What is a false positive?**
A: The system flagging normal traffic as an attack.

**Q: What is a false negative?**
A: The system failing to flag actual malicious traffic.

**Q: What is risk scoring?**
A: Fusing multiple pieces of evidence (ML anomaly + threat rule severity) into a single metric (0-100) to help administrators prioritize investigations.

**Q: Why does the system say "possible threat" rather than "confirmed attack"?**
A: Academic honesty. Without full context (like application logs or endpoint data), a network-level system can only observe suspicious patterns, not confirm absolute malice.
