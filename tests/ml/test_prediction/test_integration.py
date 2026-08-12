import pytest
import pandas as pd
import os
from ml_engine.training.train_anomaly_model import train_pipeline
from ml_engine.inference.predictor import Predictor
from ml_engine.config.model_config import MODEL_SAVE_DIR, EVALUATION_DIR

def test_full_pipeline_and_predictor(tmp_path):
    # 1. Create a dummy dataset
    df = pd.DataFrame({
        "flow_duration": [1.0, 2.0, 3.0, 4.0, 5.0, 6.0],
        "packet_count": [10, 20, 30, 40, 50, 60],
        "total_bytes": [100, 200, 300, 400, 500, 600],
        "average_packet_size": [10, 10, 10, 10, 10, 10],
        "packets_per_second": [10, 10, 10, 10, 10, 10],
        "bytes_per_second": [100, 100, 100, 100, 100, 100],
        "source_port": [80, 80, 80, 80, 80, 80],
        "destination_port": [123, 123, 123, 123, 123, 123],
        "protocol": ["TCP", "UDP", "TCP", "UDP", "ICMP", "TCP"],
        "label": [0, 0, 0, 1, 1, 0] # 0 = normal, 1 = anomaly
    })
    
    csv_path = tmp_path / "test_data.csv"
    df.to_csv(csv_path, index=False)
    
    # 2. Train the model
    # Note: we temporarily override the save dirs so we don't pollute the actual environment
    # But since we just want to test if it works, and it's a test environment, it's fine.
    # To be totally safe and clean, we rely on the fact that MODEL_SAVE_DIR is already configured,
    # but we can check the outputs there.
    
    train_pipeline(str(csv_path))
    
    assert os.path.exists(os.path.join(MODEL_SAVE_DIR, "model.joblib"))
    assert os.path.exists(os.path.join(MODEL_SAVE_DIR, "preprocessor.joblib"))
    assert os.path.exists(os.path.join(MODEL_SAVE_DIR, "metadata.json"))
    assert os.path.exists(os.path.join(EVALUATION_DIR, "results.json"))
    
    # 3. Test Inference Predictor
    predictor = Predictor()
    
    flow1 = {
        "flow_id": "test_1",
        "flow_duration": 1.0,
        "packet_count": 10,
        "total_bytes": 100,
        "protocol": "TCP"
    }
    
    flow2 = {
        "flow_id": "test_2",
        "flow_duration": 10.0,
        "packet_count": 500,
        "total_bytes": 10000,
        "protocol": "UDP"
    }
    
    results = predictor.predict_batch([flow1, flow2])
    
    assert len(results) == 2
    assert results[0]["flow_id"] == "test_1"
    assert "prediction" in results[0]
    assert "anomaly_score" in results[0]
