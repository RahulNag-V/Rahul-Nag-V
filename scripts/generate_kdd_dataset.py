import pandas as pd
import numpy as np
from sklearn.datasets import fetch_kddcup99
import os

print("Fetching KDD Cup 99 dataset...")
# Load a subset (10%) to be fast and reasonable for this project
kdd = fetch_kddcup99(percent10=True, as_frame=True)
df = kdd.frame

print("Mapping features to NetSentinel schema...")
# NetSentinel Schema:
# flow_duration, packet_count, total_bytes, average_packet_size, packets_per_second, bytes_per_second, source_port, destination_port, protocol, label

new_df = pd.DataFrame()
new_df['flow_duration'] = df['duration'].astype(float)
new_df['protocol'] = df['protocol_type'].astype(str).str.upper()

# KDD has src_bytes and dst_bytes
src_bytes = df['src_bytes'].astype(float)
dst_bytes = df['dst_bytes'].astype(float)
new_df['total_bytes'] = src_bytes + dst_bytes

# Derive packet counts (proxy estimation for missing data)
# Assume average MTU is roughly 1000 bytes for bulk traffic, small for control
new_df['packet_count'] = np.ceil(new_df['total_bytes'] / 1000.0)
new_df.loc[new_df['packet_count'] < 1, 'packet_count'] = 1.0

new_df['average_packet_size'] = new_df['total_bytes'] / new_df['packet_count']

# Calculate rates (avoid division by zero)
safe_duration = new_df['flow_duration'].replace(0, 0.001)
new_df['bytes_per_second'] = new_df['total_bytes'] / safe_duration
new_df['packets_per_second'] = new_df['packet_count'] / safe_duration

# Ports are missing in KDD Cup 99, use 0 to indicate unknown
new_df['source_port'] = 0
new_df['destination_port'] = 0

# Labels: KDD has 'normal.' and various attack types like 'smurf.', 'neptune.', etc.
# We map 'normal.' to 0, and everything else to 1 (anomaly)
# The labels in scikit-learn's kddcup99 are bytes, need to decode
labels = df['labels'].apply(lambda x: x.decode('utf-8') if isinstance(x, bytes) else x)
new_df['label'] = (labels != 'normal.').astype(int)

os.makedirs('ml_engine/datasets', exist_ok=True)
output_path = 'ml_engine/datasets/kdd99_netsentinel.csv'
new_df.to_csv(output_path, index=False)
print(f"Dataset generated at {output_path} with {len(new_df)} records.")
print(new_df['label'].value_counts())
