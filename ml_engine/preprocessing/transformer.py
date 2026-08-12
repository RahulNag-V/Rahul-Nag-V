import logging
import joblib
import os
import pandas as pd
from sklearn.compose import ColumnTransformer
from sklearn.preprocessing import StandardScaler, OneHotEncoder

from ml_engine.config.model_config import NUMERIC_FEATURES, CATEGORICAL_FEATURES

logger = logging.getLogger(__name__)

class DataTransformer:
    def __init__(self, numeric_features=NUMERIC_FEATURES, categorical_features=CATEGORICAL_FEATURES):
        self.numeric_features = numeric_features
        self.categorical_features = categorical_features
        
        self.preprocessor = ColumnTransformer(
            transformers=[
                ('num', StandardScaler(), self.numeric_features),
                ('cat', OneHotEncoder(handle_unknown='ignore', sparse_output=False), self.categorical_features)
            ]
        )
        self.is_fitted = False

    def fit_transform(self, X: pd.DataFrame) -> pd.DataFrame:
        """
        Fits the transformer to the data and returns the transformed data.
        """
        logger.info("Preprocessing started (fit_transform)")
        transformed_array = self.preprocessor.fit_transform(X)
        self.is_fitted = True
        
        feature_names = self.get_feature_names()
        logger.info("Preprocessing completed")
        return pd.DataFrame(transformed_array, columns=feature_names, index=X.index)

    def transform(self, X: pd.DataFrame) -> pd.DataFrame:
        """
        Transforms the data using the already fitted transformer.
        """
        if not self.is_fitted:
            raise ValueError("Transformer has not been fitted yet.")
        
        transformed_array = self.preprocessor.transform(X)
        feature_names = self.get_feature_names()
        return pd.DataFrame(transformed_array, columns=feature_names, index=X.index)
        
    def get_feature_names(self):
        """
        Helper method to get feature names after OneHotEncoding.
        """
        if not self.is_fitted:
            return []
            
        cat_feature_names = []
        if 'cat' in self.preprocessor.named_transformers_:
            cat_encoder = self.preprocessor.named_transformers_['cat']
            cat_feature_names = list(cat_encoder.get_feature_names_out(self.categorical_features))
            
        return self.numeric_features + cat_feature_names

    def save(self, filepath: str):
        """
        Saves the fitted transformer to disk.
        """
        if not self.is_fitted:
            raise ValueError("Cannot save an unfitted transformer.")
        
        os.makedirs(os.path.dirname(filepath), exist_ok=True)
        joblib.dump(self, filepath)
        logger.info(f"Preprocessor saved to {filepath}")

    @classmethod
    def load(cls, filepath: str) -> 'DataTransformer':
        """
        Loads a fitted transformer from disk.
        """
        if not os.path.exists(filepath):
            raise FileNotFoundError(f"Preprocessor file not found: {filepath}")
            
        transformer = joblib.load(filepath)
        logger.info(f"Preprocessor loaded from {filepath}")
        return transformer
