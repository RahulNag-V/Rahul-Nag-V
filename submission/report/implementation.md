# Implementation

The implementation separates the application into a Python Backend and a React Frontend.

### Network & ML Integration
The core logic resides in `backend/network/traffic_processor.py`. Scapy parses the raw PCAP and constructs `TrafficFlow` objects. These objects are transformed into continuous features which are fed into `ml_engine/inference/predictor.py`.

### Original Contributions
- **Network-analysis integration**: Custom flow reconstruction code replacing manual inspection.
- **ML pipeline**: Proper fit-transform isolation preventing data leakage.
- **Feature engineering**: Generating `bytes_per_second` metrics.
- **Threat detection rules**: Implementing port scan detection over time windows.
- **Risk scoring**: Mathematical fusion bounding output (0-100).
- **FastAPI integration & Database persistence**: Full stack deployment.
