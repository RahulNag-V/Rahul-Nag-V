import os
import joblib
import logging
import pandas as pd
from typing import Dict, Any, List

from ml_engine.config.model_config import MODEL_SAVE_DIR
from ml_engine.features.feature_extractor import extract_features
from ml_engine.preprocessing.transformer import DataTransformer

logger = logging.getLogger(__name__)

class Predictor:
    def __init__(self, model_dir: str = MODEL_SAVE_DIR):
        self.model_dir = model_dir
        self.model_path = os.path.join(model_dir, "model.joblib")
        self.preprocessor_path = os.path.join(model_dir, "preprocessor.joblib")
        
        self._load_model()
        
    def _load_model(self):
        if not os.path.exists(self.model_path) or not os.path.exists(self.preprocessor_path):
            raise FileNotFoundError(f"Model or preprocessor not found in {self.model_dir}. Please train the model first.")
            
        self.model = joblib.load(self.model_path)
        self.transformer = DataTransformer.load(self.preprocessor_path)
        logger.info("Model and preprocessor loaded successfully.")
        
    def predict(self, flow: Dict[str, Any]) -> Dict[str, Any]:
        """
        Predicts if a single flow is anomalous.
        """
        return self.predict_batch([flow])[0]
        
    def predict_batch(self, flows: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
        """
        Predicts anomalies for a batch of flows.
        """
        logger.info("Inference started")
        if not flows:
            return []
            
        # Convert to DataFrame
        df = pd.DataFrame(flows)
        
        # Keep track of flow_id if provided
        flow_ids = df.get("flow_id", range(len(df))).tolist()
        
        # 1. Feature Extraction (same as training)
        X_features = extract_features(df)
        
        # 2. Preprocessing
        X_transformed = self.transformer.transform(X_features)
        
        # 3. Prediction
        preds = self.model.predict(X_transformed)
        scores = self.model.decision_function(X_transformed)
        
        results = []
        for i, (pred, score) in enumerate(zip(preds, scores)):
            # IsolationForest: -1 for outlier, 1 for inlier
            prediction = "ANOMALY" if pred == -1 else "NORMAL"
            
            # Lower score means more anomalous.
            # We invert it so higher score = more anomalous for intuitiveness, 
            # or we just return the raw score and document it.
            # Scikit-learn's decision_function returns negative values for outliers
            import math
            anomaly_score = float(-score)
            
            # Ensure safe bounds for frontend/DB (no NaN/Inf)
            if math.isnan(anomaly_score) or math.isinf(anomaly_score):
                anomaly_score = 1.0 if prediction == "ANOMALY" else 0.0
            else:
                # Cap extremely large/small bounds just in case
                anomaly_score = max(-100.0, min(100.0, anomaly_score))

            
            results.append({
                "flow_id": flow_ids[i],
                "prediction": prediction,
                "anomaly_score": anomaly_score
            })
            
        return results

if __name__ == "__main__":
    # Simple test run if executed directly
    try:
        predictor = Predictor()
        dummy_flow = {
            "flow_id": "test_1",
            "flow_duration": 1.0,
            "packet_count": 10,
            "total_bytes": 5000,
            "average_packet_size": 500,
            "packets_per_second": 10.0,
            "bytes_per_second": 5000.0,
            "source_port": 80,
            "destination_port": 12345,
            "protocol": "TCP"
        }
        res = predictor.predict(dummy_flow)
        print("Prediction result:", res)
    except Exception as e:
        print("Could not run predictor test:", e)
