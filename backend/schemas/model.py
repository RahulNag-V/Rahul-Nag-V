from pydantic import BaseModel
from typing import List, Optional, Dict

class ModelMetricsResponse(BaseModel):
    model_name: str
    model_type: Optional[str] = None
    features: List[str]
    precision: Optional[float] = None
    recall: Optional[float] = None
    f1_score: Optional[float] = None
    confusion_matrix: Optional[Dict[str, int]] = None
