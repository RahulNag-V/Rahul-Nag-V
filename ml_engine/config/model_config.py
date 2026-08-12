import os

# Define absolute paths
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MODEL_SAVE_DIR = os.path.join(BASE_DIR, "models", "anomaly_model")
EVALUATION_DIR = os.path.join(BASE_DIR, "evaluation")

# Make sure directories exist
os.makedirs(MODEL_SAVE_DIR, exist_ok=True)
os.makedirs(EVALUATION_DIR, exist_ok=True)

# Feature Configuration
NUMERIC_FEATURES = [
    "flow_duration",
    "packet_count",
    "total_bytes",
    "average_packet_size",
    "packets_per_second",
    "bytes_per_second",
    "source_port",
    "destination_port"
]

CATEGORICAL_FEATURES = [
    "protocol"
]

# The target column for evaluation (if present in dataset)
LABEL_COLUMN = "label"

# Value in the label column that represents an anomaly
ANOMALY_LABEL_VALUE = 1 
NORMAL_LABEL_VALUE = 0

# Model Parameters (Isolation Forest)
MODEL_PARAMS = {
    "n_estimators": 100,
    "contamination": 0.05, # Assumes 5% of traffic is anomalous
    "random_state": 42,
    "max_samples": "auto"
}
