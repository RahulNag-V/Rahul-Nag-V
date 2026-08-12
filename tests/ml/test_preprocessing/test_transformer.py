import pytest
import pandas as pd
import os
from ml_engine.preprocessing.transformer import DataTransformer

def test_transformer(tmp_path):
    df = pd.DataFrame({
        "flow_duration": [1.0, 2.0, 3.0],
        "packet_count": [10, 20, 30],
        "protocol": ["TCP", "UDP", "TCP"]
    })
    
    transformer = DataTransformer(numeric_features=["flow_duration", "packet_count"], categorical_features=["protocol"])
    transformed = transformer.fit_transform(df)
    
    assert transformed.shape[0] == 3
    # Check saving and loading
    save_path = tmp_path / "transformer.joblib"
    transformer.save(str(save_path))
    
    loaded = DataTransformer.load(str(save_path))
    assert loaded.is_fitted
