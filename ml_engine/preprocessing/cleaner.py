import logging
import pandas as pd
import numpy as np

logger = logging.getLogger(__name__)

def load_and_clean_dataset(filepath: str, label_column: str = None):
    """
    Loads a dataset (CSV or Parquet) and cleans it.
    Returns:
        X (pd.DataFrame): The cleaned dataset.
        y (pd.Series or None): The labels if label_column is provided and exists.
    """
    logger.info(f"Dataset loading started: {filepath}")
    
    if filepath.endswith('.csv'):
        df = pd.read_csv(filepath)
    elif filepath.endswith('.parquet'):
        df = pd.read_parquet(filepath)
    else:
        raise ValueError("Unsupported file format. Must be .csv or .parquet")
        
    initial_rows = len(df)
    logger.info(f"Rows loaded: {initial_rows}")
    
    # Replace infinities with NaN
    df.replace([np.inf, -np.inf], np.nan, inplace=True)
    
    # Count missing values
    missing_count = df.isna().sum().sum()
    if missing_count > 0:
        logger.info(f"Missing values found: {missing_count}. Dropping rows with missing values.")
        df.dropna(inplace=True)
        
    final_rows = len(df)
    logger.info(f"Rows removed: {initial_rows - final_rows}")
    logger.info(f"Final dataset size: {final_rows}")
    
    y = None
    if label_column and label_column in df.columns:
        y = df[label_column]
        X = df.drop(columns=[label_column])
    else:
        X = df
        
    return X, y
