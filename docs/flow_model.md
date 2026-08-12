# NetSentinel Flow Model

## Packet vs. Flow Semantics

NetSentinel aggregates raw network packets into bidirectional communication streams called **Flows**.
Therefore, the total packet count of a PCAP will almost always be greater than the total flow count, unless every single packet in the capture belongs to a completely unique and independent connection.

### Flow Key Generation
Flows are grouped deterministically using a bidirectional 5-tuple key:
`{Lower_IP}:{Lower_Port}-{Higher_IP}:{Higher_Port}-{Protocol}`

By sorting the source and destination IPs/ports lexicographically before concatenation, NetSentinel ensures that request packets (e.g., `A -> B`) and response packets (e.g., `B -> A`) are correctly mapped to the exact same flow bucket in memory.

### Flow Properties
- **Packet Count**: The sum of all individual packets exchanged in both directions.
- **Total Bytes**: The sum of the byte lengths of all packets in the flow.
- **Duration**: The difference between the earliest packet timestamp and the latest packet timestamp within the flow.
- **Rates (PPS/BPS)**: Calculated by dividing the packet/byte count by the flow duration (bounded to a minimum of 1.0 second to prevent division by zero or infinite scaling for near-instantaneous bursts).

### Why Counts Differ
When 476 packets are analyzed, they might collapse into 462 flows. This indicates that while the vast majority of packets were part of unique connections (e.g., a port scan where each probe is a unique flow), there were a small number of packets that were bidirectional responses belonging to an established connection (e.g., standard TCP handshakes or UDP DNS queries/responses).
