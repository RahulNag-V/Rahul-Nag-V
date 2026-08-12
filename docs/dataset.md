# Dataset Documentation

This document describes the structure and properties of the dataset utilized by NetSentinel's machine learning model.

## Properties
- **Dataset name**: Not documented
- **Source**: Not documented
- **Format**: PCAP (converted to tabular data during preprocessing)
- **Number of records**: Varies based on the PCAP uploaded for inference.
- **Labels**: Unsupervised (No labels are explicitly required for inference).
- **Train/test strategy**: Temporal or Random Split (20% holdout for evaluation during training).

## Features
The following features are actively extracted from raw network traffic by the `flow_builder` and utilized by the model:
- `flow_duration`: Total time of the bidirectional flow in seconds.
- `packet_count`: Total number of packets in the flow.
- `total_bytes`: Total payload and header bytes transferred.
- `average_packet_size`: `total_bytes / packet_count`.
- `packets_per_second`: Rate of packet transmission.
- `bytes_per_second`: Rate of data transmission (throughput).
- `source_port`: The initiating port number.
- `destination_port`: The target port number.
- `protocol`: Numerical identifier (e.g. TCP=6, UDP=17).
- `tcp_flags_count`: Number of active TCP flags observed (SYN, ACK, FIN, etc).

## Preprocessing
- **Scaling**: All continuous features are scaled using `StandardScaler` to have zero mean and unit variance.
- **Imputation**: Missing values (if any) are filled with the column mean.

## Limitations
- The dataset model relies purely on volumetric and structural features. It does not inspect deep payload signatures.
- Due to the nature of unsupervised anomaly detection, anomalies in the dataset represent mathematical outliers, not necessarily confirmed malicious behavior.
