# Chapter 3: Problem Statement

Traditional network monitoring tools are predominantly manual or rely on static signature rules. This approach presents several critical challenges in modern network environments:

1. **Massive Data Volumes**: The large amount of raw packet information generated daily overwhelms security analysts.
2. **Difficult Manual Analysis**: Manually sifting through PCAP files using tools like Wireshark is incredibly time-consuming and prone to human error.
3. **Hidden Threats**: Because analysts are overwhelmed, sophisticated or subtle suspicious behavior can easily be overlooked.
4. **Zero-Day Vulnerabilities**: Static signatures cannot detect new, undocumented attack vectors.

Therefore, there is a distinct need for an automated anomaly detection system capable of processing network traffic at scale, identifying unknown deviations using machine learning, and presenting the findings in an interpretable format.
