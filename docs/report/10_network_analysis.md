# Chapter 10: Network Analysis

The network analysis module is responsible for converting raw data into structured, meaningful information. 

Using **Scapy**, the system iterates through every packet in the uploaded PCAP. 
- **Protocol Identification**: It checks for IP, TCP, UDP, and ICMP layers.
- **Flow Construction**: It generates a unique hash based on the source IP, destination IP, source port, destination port, and protocol. Packets sharing this hash (in either direction) are aggregated into a single `TrafficFlow` object.
- **Traffic Statistics**: By tracking the timestamp of the first and last packet, it calculates `flow_duration`. By summing the lengths of the packets, it calculates `total_bytes`. From these, derived metrics like `bytes_per_second` are computed.

This stateful flow reconstruction is a critical prerequisite for behavioral ML analysis.
