# ML Model Audit

**Model:** IsolationForest (sklearn.ensemble)

**Training dataset:** test_data.csv (A small synthetic dataset used to initialize the model artifact. The original pipeline code suggests KDDCup99 was intended, but the final compiled `model.joblib` metadata explicitly references `test_data.csv` without true labels.)

**Evaluation dataset:** None

**Features:**
- flow_duration
- packet_count
- total_bytes
- average_packet_size
- packets_per_second
- bytes_per_second
- source_port
- destination_port
- protocol_ICMP
- protocol_TCP
- protocol_UDP

**Target:** None (Unsupervised Anomaly Detection)

**Preprocessing:** DataTransformer (StandardScaler logic applied purely on training distribution and saved dynamically to prevent future data leakage).

**Prediction:** Raw model inference (-1 for outlier, 1 for inlier) mapped conditionally to `ANOMALY` or `NORMAL` strings.

**Anomaly score:** Extracted from scikit-learn's `decision_function()`, inverted and capped linearly between -100.0 and 100.0, where higher scores represent higher anomaly certainty.
