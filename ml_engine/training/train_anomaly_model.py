import os
import json
import logging
import joblib
from datetime import datetime, timezone
from sklearn.ensemble import IsolationForest
from sklearn.model_selection import train_test_split

from ml_engine.config.model_config import (
    MODEL_SAVE_DIR, 
    LABEL_COLUMN,
    MODEL_PARAMS,
    ANOMALY_LABEL_VALUE
)
from ml_engine.preprocessing.cleaner import load_and_clean_dataset
from ml_engine.features.feature_extractor import extract_features
from ml_engine.preprocessing.transformer import DataTransformer
from ml_engine.evaluation.evaluator import evaluate_model

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

def train_pipeline(dataset_path: str):
    """
    Trains the Isolation Forest anomaly detection model.
    
    Security & Reproducibility Guidelines Followed:
    1. Data Leakage Prevention: 
       - Features are extracted before train/test split.
       - The preprocessor (DataTransformer) is fit ONLY on the training data (`X_train`), 
         and then used to transform the testing data (`X_test`). This ensures no future 
         data knowledge leaks into the scaling parameters.
    2. Reproducibility:
       - The random seed is enforced globally through `MODEL_PARAMS["random_state"]` (default: 42).
       - Both train_test_split and IsolationForest use the exact same random state.
    """
    logger.info("Pipeline started")
    
    # 1. Clean data
    X_raw, y_raw = load_and_clean_dataset(dataset_path, label_column=LABEL_COLUMN)
    
    # 2. Extract features
    X_features = extract_features(X_raw)
    
    # 3. Split data if labels exist to avoid leakage
    if y_raw is not None:
        # Convert string labels to binary if necessary
        y = (y_raw == ANOMALY_LABEL_VALUE).astype(int)
        
        # We perform a temporal split if it's network data, but lacking timestamp, we do random
        X_train, X_test, y_train, y_test = train_test_split(
            X_features, y, test_size=0.2, random_state=MODEL_PARAMS.get("random_state", 42)
        )
    else:
        logger.warning("No labels found in dataset. Unsupervised training and limited evaluation will proceed.")
        X_train = X_features
        X_test = X_features
        y_train = None
        y_test = None
        
    # 4. Preprocess features
    transformer = DataTransformer()
    X_train_transformed = transformer.fit_transform(X_train)
    X_test_transformed = transformer.transform(X_test)
    
    # 5. Train model
    logger.info("Model training started")
    model = IsolationForest(
        n_estimators=MODEL_PARAMS["n_estimators"],
        contamination=MODEL_PARAMS["contamination"],
        random_state=MODEL_PARAMS["random_state"],
        max_samples=MODEL_PARAMS["max_samples"]
    )
    
    # IsolationForest is unsupervised, we only fit on X
    model.fit(X_train_transformed)
    logger.info("Model training completed")
    
    # 6. Evaluate
    feature_names = transformer.get_feature_names()
    if y_test is not None:
        evaluate_model(model, X_test_transformed, y_test, feature_names=feature_names)
        
    # 7. Save model and artifacts
    model_path = os.path.join(MODEL_SAVE_DIR, "model.joblib")
    preprocessor_path = os.path.join(MODEL_SAVE_DIR, "preprocessor.joblib")
    metadata_path = os.path.join(MODEL_SAVE_DIR, "metadata.json")
    
    joblib.dump(model, model_path)
    transformer.save(preprocessor_path)
    
    metadata = {
        "model_name": "IsolationForest",
        "training_date": datetime.now(timezone.utc).isoformat(),
        "feature_names": feature_names,
        "dataset": os.path.basename(dataset_path),
        "model_parameters": MODEL_PARAMS,
        "version": "1.0"
    }
    
    with open(metadata_path, "w") as f:
        json.dump(metadata, f, indent=4)
        
    logger.info(f"Model saved: {MODEL_SAVE_DIR}")
    
    # Print summary
    print(f"\nDataset:\n  Rows: {len(X_raw)}")
    print(f"\nFeatures:\n  {len(feature_names)}")
    print(f"\nModel:\n  Isolation Forest")
    print(f"\nTraining complete.\n")
    print(f"Model saved:\n  {MODEL_SAVE_DIR}")

if __name__ == "__main__":
    import sys
    if len(sys.argv) > 1:
        train_pipeline(sys.argv[1])
    else:
        print("Usage: python -m ml_engine.training.train_anomaly_model <path_to_dataset>")
