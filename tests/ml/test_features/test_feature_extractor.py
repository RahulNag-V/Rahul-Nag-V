import pytest
import pandas as pd
from ml_engine.features.feature_extractor import extract_features

def test_extract_features():
    df = pd.DataFrame({
        "flow_duration": [1.0, 2.0],
        "packet_count": [10, 20],
        "protocol": ["TCP", "UDP"],
        "ignored_column": ["A", "B"]
    })
    
    extracted = extract_features(df, numeric_cols=["flow_duration", "packet_count", "total_bytes"], categorical_cols=["protocol"])
    
    assert "ignored_column" not in extracted.columns
    assert "protocol" in extracted.columns
    
    # Check that missing columns are filled with 0.0
    assert "total_bytes" in extracted.columns
    assert extracted["total_bytes"].iloc[0] == 0.0
