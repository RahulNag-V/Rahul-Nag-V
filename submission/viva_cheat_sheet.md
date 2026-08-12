# Viva Cheat Sheet

**Project:** NetSentinel
**Frontend:** React + Vite + Tailwind CSS
**Backend:** FastAPI
**Database:** SQLite + SQLAlchemy ORM
**ML:** Isolation Forest (Unsupervised)
**Input:** PCAP
**Output:** Network analysis + anomaly detection + security alerts
**Main ML concept:** Anomaly Detection (Statistical Outliers)
**Main security concept:** Possible Threat Detection (Heuristics)
**Risk Score:** 0–100 (LOW, MEDIUM, HIGH, CRITICAL)

### Tough Questions Quick Answers:
- **Why Isolation Forest?** Perfect for anomalies. Isolates outliers without needing every attack type explicitly labeled.
- **Is an anomaly always an attack?** No. It means unusual behavior. Needs context/heuristics to confirm.
- **Can it detect every attack?** No. Covers implemented models. Not a complete enterprise IDS.
- **Why use both ML and rules?** ML finds unknown behavior. Rules provide interpretable, hard evidence for known behaviors.
- **Why SQLite?** Lightweight, free, zero-config. Perfect for this scale.
- **Why FastAPI?** High performance Python API, integrates perfectly with Scikit-learn.
- **Why React?** Component-based, dynamic UI.
