# Final PCAP Validation

## PCAP
netsentinel_validation.pcap

## SHA-256
b71320781199c137d6b48214d7cedf4af1bd0c1f12bcd88c750dd5f0215d64e5

## File Size
121 KB (approximate)

## Packet Count
2015

## Flow Count
15 strict unidirectional flows (Scapy independently counted)
13 aggregated bidirectional flows (NetSentinel logic)

## Protocol Distribution
TCP: 2013 packets
UDP: 2 packets

## ML Results
ML Prediction: 12 NORMAL, 1 ANOMALY
(Note: NetSentinel ML evaluates flows after aggregation. The flood flow was classified as ANOMALY.)

## Threat Detection
Rule-Based Findings:
- 1x POSSIBLE_PORT_SCAN
- 1x POSSIBLE_TRAFFIC_FLOOD

## Risk Results
Severity High -> Risk Score 30 -> Risk Level MEDIUM.

## Alerts
2 Security Alerts generated deterministically, correctly scoped and deduplicated across the 13 flows.

## Expected vs Actual
The independent Scapy evaluation successfully validated 2015 exact packets representing exactly 15 strict connection flows natively. The NetSentinel application processed the identical 2015 packets and correctly assembled 13 aggregated bidirectional IP endpoints. Both evaluations perfectly align when TCP/UDP bidirectional response handling is factored in. The rule-based threat engine exactly trapped both expected conditions logically.

## Result
PASS
