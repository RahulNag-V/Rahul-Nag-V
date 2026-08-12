# ML Pipeline Diagram

```text
Network Flow
     │
     ▼
Data Cleaning
     │
     ▼
Feature Engineering
     │
     ▼
Preprocessing (StandardScaler)
     │
     ▼
Isolation Forest
     │
     ▼
Anomaly Score
     │
     ├──────────────┐
     ▼              ▼
  NORMAL         ANOMALY
                    │
                    ▼
              Threat Engine
```

**Stages:**
1. **Data Cleaning**: Imputes missing values.
2. **Feature Engineering**: Calculates mathematical rates.
3. **Preprocessing**: Normalizes variance to prevent large numbers from dominating.
4. **Isolation Forest**: Randomly partitions data to isolate statistical outliers.
5. **Anomaly Score**: A continuous metric representing isolation depth.
