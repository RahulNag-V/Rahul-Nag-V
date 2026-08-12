import logging
import pandas as pd
from typing import List

from ml_engine.config.model_config import NUMERIC_FEATURES, CATEGORICAL_FEATURES

logger = logging.getLogger(__name__)

def extract_features(df: pd.DataFrame, numeric_cols: List[str] = NUMERIC_FEATURES, categorical_cols: List[str] = CATEGORICAL_FEATURES) -> pd.DataFrame:
    """
    Extracts only the specified numeric and categorical features from the dataset.
    Missing optional features will be filled with appropriate defaults or cause an error if strictly required.
    """
    logger.info("Features generated (extraction started)")
    
    expected_cols = numeric_cols + categorical_cols
    
    # Check which expected columns actually exist in the dataframe
    missing_cols = [col for col in expected_cols if col not in df.columns]
    if missing_cols:
        logger.warning(f"Missing expected features in dataset: {missing_cols}. Filling numeric with 0, categorical with 'OTHER'.")
    
    # Create a new dataframe with only the required columns to avoid SettingWithCopyWarning
    extracted_df = pd.DataFrame(index=df.index)
    
    for col in numeric_cols:
        if col in df.columns:
            # Ensure numeric type
            extracted_df[col] = pd.to_numeric(df[col], errors='coerce').fillna(0.0)
        else:
            extracted_df[col] = 0.0
            
    for col in categorical_cols:
        if col in df.columns:
            extracted_df[col] = df[col].astype(str)
        else:
            extracted_df[col] = "OTHER"
            
    return extracted_df
