import pytest
import pandas as pd
import numpy as np
import os
from ml_engine.preprocessing.cleaner import load_and_clean_dataset

def test_load_and_clean(tmp_path):
    df = pd.DataFrame({
        "A": [1, 2, np.inf, 4],
        "B": [5, np.nan, 7, 8],
        "label": [0, 1, 0, 1]
    })
    csv_path = tmp_path / "test.csv"
    df.to_csv(csv_path, index=False)
    
    X, y = load_and_clean_dataset(str(csv_path), label_column="label")
    
    # Rows with inf (idx 2) and nan (idx 1) should be dropped
    assert len(X) == 2
    assert len(y) == 2
    assert "label" not in X.columns
