# Machine Learning Pipeline Architecture

The Machine Learning engine in NetSentinel is responsible for detecting anomalous network traffic patterns without relying purely on static signatures.

## Model
**Algorithm**: Isolation Forest (Unsupervised Anomaly Detection)
**Features Used**: Flow duration, packet count, total bytes, average packet size, packets per second, bytes per second, tcp flags count.

## Data Leakage Prevention & Reproducibility
To ensure the model is robust and suitable for production, the following strict guidelines are enforced during the training pipeline (`ml_engine/training/train_anomaly_model.py`):

1. **No Data Leakage (Fit-Transform Protocol)**
   The scaling parameters (e.g., StandardScaler mean/variance) are calculated **only** on the training set (`X_train.fit_transform`). The exact same pre-calculated parameters are then applied to the test set (`X_test.transform`). The model never "sees" the test distribution during training.
   
2. **Reproducibility**
   - The entire training pipeline uses deterministic random seeds (`random_state=42`) across the `train_test_split` and the `IsolationForest` estimator.
   - The model and exact preprocessor states are serialized using `joblib`.
   - Training metadata (timestamp, model params, dataset version) is stored in `metadata.json` alongside the trained model to ensure auditable versioning.

## Pipeline Steps
1. **Extraction**: PCAP is parsed by `scapy` into flow features.
2. **Preprocessing**: Data passes through `DataTransformer` (Imputation + Scaling).
3. **Inference**: Predicts `-1` (Anomaly) or `1` (Normal).
4. **Scoring**: Negative outputs are mapped to risk scores for the Threat Engine.
