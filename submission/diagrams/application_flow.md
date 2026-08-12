# Application Flow

```text
START
 │
 ├── 1. Administrator accesses React UI
 ├── 2. Dashboard loads aggregate SQLite stats via FastAPI
 ├── 3. Admin navigates to Analyze tab
 ├── 4. PCAP file selected and POSTed to backend
 ├── 5. Background analysis triggers (Network -> ML -> Threat)
 ├── 6. UI polls session status
 ├── 7. Processing completes -> Status COMPLETED
 ├── 8. Admin reviews active Security Alerts
 ├── 9. Admin updates alert status to REVIEWED via PATCH request
 └── 10. Dashboard updates automatically
```
