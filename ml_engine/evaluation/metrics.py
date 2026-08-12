import logging
from sklearn.metrics import precision_score, recall_score, f1_score, confusion_matrix
from typing import Dict, Any

logger = logging.getLogger(__name__)

def calculate_metrics(y_true, y_pred) -> Dict[str, Any]:
    """
    Calculates classification metrics for anomaly detection.
    Assuming y_true and y_pred contain 1 for anomaly and 0 for normal.
    """
    logger.info("Calculating evaluation metrics")
    
    try:
        precision = precision_score(y_true, y_pred, zero_division=0)
        recall = recall_score(y_true, y_pred, zero_division=0)
        f1 = f1_score(y_true, y_pred, zero_division=0)
        cm = confusion_matrix(y_true, y_pred)
        
        # Binary classification assumption (0: normal, 1: anomaly)
        if cm.shape == (2, 2):
            tn, fp, fn, tp = cm.ravel()
        else:
            tn, fp, fn, tp = 0, 0, 0, 0
            
        metrics = {
            "precision": float(precision),
            "recall": float(recall),
            "f1_score": float(f1),
            "confusion_matrix": cm.tolist(),
            "normal_samples": int(sum(y_true == 0)),
            "anomalous_samples": int(sum(y_true == 1)),
            "false_positives": int(fp),
            "false_negatives": int(fn)
        }
        
        return metrics
    except Exception as e:
        logger.error(f"Error calculating metrics: {e}")
        return {}
