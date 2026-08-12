# Chapter 11: Machine Learning

NetSentinel utilizes an unsupervised Machine Learning pipeline to detect zero-day anomalies.

### Algorithm Selection
The chosen algorithm is the **Isolation Forest**. Unlike algorithms that attempt to profile "normal" behavior, Isolation Forest explicitly isolates anomalies by randomly partitioning the dataset. Because anomalies are "few and different," they require fewer partitions to isolate, resulting in shorter path lengths in the trees.

### Pipeline
1. **Network Flow**: Structured dictionaries are received from the analyzer.
2. **Feature Extraction**: 10 specific numeric features are selected.
3. **Data Cleaning**: Missing values are imputed.
4. **Preprocessing**: `StandardScaler` normalizes the variance.
5. **Prediction**: The Isolation Forest outputs a prediction (-1 for Anomaly, 1 for Normal) and a continuous Anomaly Score.

Data leakage is strictly prevented by isolating the fitting of the `StandardScaler` to the training set prior to inference.
