# Chapter 17: Testing

Robust testing was conducted to ensure the reliability of the system.

### Test Categories
- **Unit Tests**: Verified isolated functions, such as the mathematical bounds of the Risk Scoring algorithm.
- **Integration Tests**: Tested the interaction between the FastAPI routes and the SQLite database.
- **End-to-End Test**: A full synthetic PCAP was passed through the API via a `TestClient`, verifying flow extraction, ML prediction, threat generation, and database persistence in a single pass.

All expected backend test cases (38 total) passed successfully, confirming the system's operational integrity.
