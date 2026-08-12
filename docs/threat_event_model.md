# Threat Event Model

This document explains the conceptual mapping between network traffic, threat engine detections, and user-facing security alerts in NetSentinel.

## Definitions

1. **Flow (Traffic Record)**: A directional summary of raw packets between a `source_ip` and `destination_ip` (often including ports and protocol). This represents raw networking data before security analysis is applied. 
2. **Detection Event**: An aggregation of potentially malicious behavior happening across one or more flows over a specific duration (the "time window").
3. **Security Alert**: The final record persisted to the database and presented on the Dashboard, describing the Detection Event and its evidence.

## Alert Deduplication & Grouping

A common failure mode in intrusion detection systems is "alert fatigue", where a single sustained attack generates thousands of alerts because it is evaluated on a per-packet or per-flow basis. 

In NetSentinel, we implement **event deduplication** to ensure that an ongoing attack is grouped into logical alerts based on the following grouping keys:

### 1. Source IP
The origin of the attack.

### 2. Destination IP
The specific target of the attack. 

### 3. Detection Time Window
The time span in which the behavior is evaluated (e.g., 60 seconds).

By grouping `(source_ip, destination_ip, time_window)`, we ensure that:
- A sustained traffic flood consisting of 1,000 flows within a 60-second window generates **exactly one** `POSSIBLE_TRAFFIC_FLOOD` alert for that target.
- A port scan targeting 5,000 ports on a single host generates **exactly one** `POSSIBLE_PORT_SCAN` alert, rather than one alert per port.
- If the attacker begins targeting a *different* host (`destination_ip`), a separate alert is correctly generated for that new target.
- If the attacker stops, and then resumes the attack 10 minutes later (in a different time window), a new alert is generated.
