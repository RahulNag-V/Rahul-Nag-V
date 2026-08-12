# NetSentinel Risk Model

This document explains how NetSentinel calculates and presents Global Risk compared to Local Threat Severity.

## Concepts

### 1. Threat Severity (Local)
Every individual threat rule that triggers produces a `ThreatFinding`. This finding has a static **Severity** assigned to it (e.g., a Port Scan might always be `HIGH`). This describes the potential seriousness of *that specific event* in isolation.

### 2. Risk Score (Global)
The **Risk Score** is an aggregated metric out of 100 representing the *overall danger* of the entire network analysis session. It combines all local threat findings along with any Machine Learning anomalies.

### 3. Risk Level (Categorical Global)
The **Risk Level** is a human-readable categorization of the numeric Risk Score.

---

## Risk Calculation Formula

The risk score is calculated in `backend/threat_engine/risk_scoring.py` using a transparent additive model.

**Base Score:** Starts at `0`.

**1. ML Anomaly Contribution:**
If the Machine Learning model predicts an anomaly (`is_anomaly=True`), the risk score immediately increases by `30` points (the `ML_ANOMALY_BASE_SCORE`).

**2. Threat Rule Contributions:**
For every detected `ThreatFinding`, its assigned severity adds a fixed number of points to the score:
- `LOW`: +10
- `MEDIUM`: +20
- `HIGH`: +30
- `CRITICAL`: +50

**3. Cap:**
The final sum is hard-capped at a maximum of `100` and a minimum of `0`.

---

## Risk Level Boundaries

The numeric Risk Score maps directly to a discrete Risk Level string. 

- **0 - 29**: `LOW`
- **30 - 59**: `MEDIUM`
- **60 - 79**: `HIGH`
- **80 - 100**: `CRITICAL`

---

## Example: The "Risk 30 + HIGH Severity" Scenario

You may occasionally see a single alert displayed with:
- **Severity:** `HIGH`
- **Risk Level:** `MEDIUM` (Score: 30)

This is mathematically correct and working as designed. 

**Why?**
If a single `HIGH` severity event occurs (such as a solitary port scan) during a session that is otherwise completely benign (no ML anomaly, no other threats), the calculation is simply:
`0 (base) + 30 (HIGH threat) = 30`.

Because `30` falls into the `30-59` bracket, the global risk is classified as `MEDIUM`. A single high-severity local event in an otherwise normal network produces a medium overall risk for that slice of time.
