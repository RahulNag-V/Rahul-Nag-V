# Chapter 13: Risk Scoring

The Risk Scoring module mathematically fuses the outputs of the ML Engine and the Threat Engine.

### Calculation
- **ML Anomaly Evidence**: Adds a base score (e.g., 30 points).
- **Rule-Based Evidence**: Adds points based on severity (LOW: +10, CRITICAL: +50).
- **Risk Score**: The sum is capped strictly between 0 and 100.

### Risk Levels
The score is mapped to actionable levels:
- **0–29**: LOW
- **30–59**: MEDIUM
- **60–79**: HIGH
- **80–100**: CRITICAL

This provides security administrators with a clear prioritization queue for incident response.
