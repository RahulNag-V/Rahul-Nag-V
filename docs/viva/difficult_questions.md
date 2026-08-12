# Difficult Viva Questions

### "Is this really AI?"
**Answer:** The system uses a machine-learning anomaly detection model, specifically Isolation Forest, to identify unusual network-flow behavior. It is a subset of AI (Unsupervised Machine Learning). The deterministic threat rules are heuristics, not AI, but the fusion of both creates the final system.

### "Can your system detect every cyberattack?"
**Answer:** No. It is not designed to guarantee detection of every attack. It identifies anomalous behavior and selected suspicious patterns. Its effectiveness depends on the available traffic features, the quality of the dataset, and the specific detection rules configured.

### "Why not Deep Learning?"
**Answer:** Isolation Forest is lightweight, highly suitable for anomaly detection on tabular data, requires less computational infrastructure, and is easier to train, evaluate, and explain for the scope of this project. Deep learning sequence models are a valid future scope.

### "What is your original contribution?"
**Answer:** The original contribution is the integration of the pipeline: I engineered the custom logic to reconstruct stateless Scapy packets into stateful flows, extracted features, configured the ML anomaly-detection pipeline, designed the Threat-rule engine, built the Risk scoring fusion algorithm, and integrated all of this into a full-stack FastAPI/React dashboard architecture.
