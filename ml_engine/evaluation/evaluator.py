import json
import os
import logging
from typing import Dict, Any

from ml_engine.evaluation.metrics import calculate_metrics
from ml_engine.config.model_config import EVALUATION_DIR

logger = logging.getLogger(__name__)

def evaluate_model(model, X_test, y_test, feature_names=None) -> Dict[str, Any]:
    """
    Evaluates the model on test data and saves the results.
    """
    logger.info("Evaluation started")
    
    # Generate predictions
    y_pred_raw = model.predict(X_test)
    
    # IsolationForest outputs 1 for inliers (normal) and -1 for outliers (anomaly)
    # We map this to our standard: 0 for normal, 1 for anomaly
    y_pred = [1 if x == -1 else 0 for x in y_pred_raw]
    
    metrics = calculate_metrics(y_test, y_pred)
    
    results = {
        "model": "IsolationForest",
        "features": feature_names or [],
        **metrics
    }
    
    results_path = os.path.join(EVALUATION_DIR, "results.json")
    with open(results_path, "w") as f:
        json.dump(results, f, indent=4)
        
    logger.info(f"Evaluation completed. Results saved to {results_path}")
    return results
