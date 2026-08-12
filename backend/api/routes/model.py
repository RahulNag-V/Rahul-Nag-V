import os
import json
from fastapi import APIRouter, Depends
from typing import Optional
from backend.schemas.model import ModelMetricsResponse
from backend.config.settings import settings
from backend.api.auth import get_current_user

router = APIRouter(prefix="/api/model", tags=["Model"])

@router.get("/metrics", response_model=Optional[ModelMetricsResponse])
def get_model_metrics(clerk_user_id: str = Depends(get_current_user)):
    # Attempt to load the evaluation results from Phase 3
    results_path = os.path.join(settings.BASE_DIR, "ml_engine", "evaluation", "results.json")
    if os.path.exists(results_path):
        try:
            with open(results_path, "r") as f:
                data = json.load(f)
                
            # Map fields to match frontend expectations
            response_data = {
                "model_name": data.get("model", "Unknown Model"),
                "model_type": "Unsupervised Anomaly Detection" if data.get("model") == "IsolationForest" else None,
                "features": data.get("features", []),
                "precision": data.get("precision"),
                "recall": data.get("recall"),
                "f1_score": data.get("f1_score")
            }
            
            # Map confusion matrix from [[tn, fp], [fn, tp]] to dictionary
            cm = data.get("confusion_matrix")
            if cm and len(cm) == 2 and len(cm[0]) == 2 and len(cm[1]) == 2:
                response_data["confusion_matrix"] = {
                    "tn": cm[0][0],
                    "fp": cm[0][1],
                    "fn": cm[1][0],
                    "tp": cm[1][1]
                }
                
            return response_data
        except Exception:
            return None
    return None
