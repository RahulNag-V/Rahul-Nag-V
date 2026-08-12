# Machine Learning Viva Questions

**Q: What is anomaly detection?**
A: Identifying rare items, events, or observations that raise suspicions by differing significantly from the majority of the data.

**Q: Why did you choose Isolation Forest?**
A: It is an unsupervised algorithm highly efficient for continuous data. Instead of profiling normal behavior, it explicitly isolates anomalies by randomly partitioning data, making it perfect for zero-day network threats without requiring perfectly labeled datasets.

**Q: How does Isolation Forest work?**
A: It builds an ensemble of random trees. Anomalies, being "few and different," require fewer random splits to isolate than normal points, placing them closer to the root of the trees.

**Q: What is an anomaly score?**
A: A continuous value representing how isolated a data point is. Higher isolation means a higher anomaly score.

**Q: What is preprocessing?**
A: Transforming raw data into a clean format. In our system, scaling features to have zero mean and unit variance (StandardScaler).

**Q: What is feature engineering?**
A: Creating informative metrics from raw data (e.g., calculating `bytes_per_second` from total bytes and duration).

**Q: What is data leakage?**
A: When information from the test set or future data is accidentally used during training (e.g., scaling the entire dataset before splitting). We prevented this via fit-transform isolation.

**Q: Why should IP addresses generally not be used blindly as ML features?**
A: Because they are categorical identifiers that change depending on the network. A model trained on specific IPs will overfit and fail on a different network.

**Q: What is precision?**
A: The ratio of correctly predicted positive observations to the total predicted positives (True Positives / (True Positives + False Positives)).

**Q: What is recall?**
A: The ratio of correctly predicted positive observations to all observations in actual class (True Positives / (True Positives + False Negatives)).

**Q: What is F1 score?**
A: The harmonic mean of Precision and Recall.

**Q: Why can accuracy be misleading for imbalanced security data?**
A: If a dataset is 99% normal, a model that simply guesses "Normal" every time is 99% accurate but completely useless for security.

**Q: How do you evaluate an unsupervised model?**
A: By providing a holdout labeled dataset solely for evaluation, or by manual expert review of the top N anomalies.
