# Phase 14: Security, Threat Detection & Risk Engine Correction Report

## Previous Problems
- ML Anomalies forcibly generated `UNKNOWN_ANOMALY` security alerts, incorrectly implying that every statistical anomaly was a confirmed attack.
- Flow-level threat findings (`traffic_flood` and `dns_anomaly`) failed to propagate their `flow_id`, meaning the Phase 13 alerts could not definitively trace back to the actual database traffic records.
- Overly aggressive security terminology was used without sufficient evidential backing.

## Threat Rules
1. **Port Scan**: Identifies an IP touching 5+ distinct ports in 60s.
2. **Traffic Flood**: Identifies a flow exceeding 1000 pps or 1,000,000 bps.
3. **DNS Anomaly**: Identifies a DNS flow exceeding 50 pps.

## Rule Scope
- `port_scan`: SESSION LEVEL (aggregates multiple flows).
- `traffic_flood`: FLOW LEVEL (evaluates an individual connection).
- `dns_anomaly`: FLOW LEVEL (evaluates an individual connection).

## Evidence
- Evidence is dynamically synthesized from actual runtime parameters (e.g., specific packet rates, distinct port counts, calculation windows).
- Alert-to-Traffic links are explicitly enforced for flow-level rules via the `flow_id` propagation in the `SecurityAlert` schema.

## Risk Calculation
- Risk Score = `ML_ANOMALY_BASE_SCORE` (30 if anomalous) + Sum(`THREAT_SEVERITY_SCORES`) up to a strict cap of 100.
- ML Anomalies only inflate this score; they no longer generate false-positive alerts.

## Severity Mapping
- LOW: 0 - 29
- MEDIUM: 30 - 59
- HIGH: 60 - 79
- CRITICAL: 80 - 100

## Tests
- Backend Unit Tests: Evaluated `detect_threats()` handling 0-flow normal traffic, deterministic ML anomaly scores (0 alerts produced), and threshold breaches. 
- Execution proved that `test_ml_anomaly_only` successfully generated `0` alerts with a `MEDIUM` risk profile.

## Remaining Limitations
None currently identified impacting Phase 14. Ready for Phase 15.
