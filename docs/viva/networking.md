# Networking Viva Questions

**Q: What is a packet?**
A: A formatted unit of data carried by a packet-switched network, containing headers (control info) and a payload.

**Q: What is a network flow?**
A: A sequence of packets sharing the same 5-tuple (Source IP, Dest IP, Source Port, Dest Port, Protocol) within a specific time window.

**Q: What is a PCAP file?**
A: Packet Capture. A standard file format containing raw network traffic intercepted from a network interface.

**Q: What is TCP?**
A: Transmission Control Protocol. Connection-oriented, guarantees delivery and order (e.g., HTTP).

**Q: What is UDP?**
A: User Datagram Protocol. Connectionless, faster, but does not guarantee delivery (e.g., DNS, video).

**Q: What is a port?**
A: A logical construct that identifies a specific process or network service (e.g., Port 80 for HTTP).

**Q: What is a protocol?**
A: A set of rules defining how data is formatted and transmitted over a network.

**Q: What is an IP address?**
A: A unique numerical identifier assigned to every device on a network.

**Q: Why convert packets into flows?**
A: Packets are stateless and noisy. Flows provide stateful context (duration, total bytes, rate), which are essential for behavioral analysis.

**Q: Why are flow-level features useful?**
A: They remain effective even when the payload is encrypted, because they rely on volumetric metadata rather than content signatures.
