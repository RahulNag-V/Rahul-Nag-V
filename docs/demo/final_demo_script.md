# NetSentinel - Live Demo Script

**Target Time:** 4–6 minutes.

### 1. Preparation (Before Presentation)
1. **Start Backend**: `.\venv\Scripts\python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000`
2. **Start Frontend**: `npm run dev`
3. Have `data/sample_pcaps/test_traffic.pcap` ready on your desktop or easily accessible folder.

### 2. The Demonstration

**Step 1: Dashboard Landing (30s)**
- *Action*: Open `http://localhost:5173`.
- *Script*: "Welcome to the NetSentinel dashboard. As you can see, this is our main hub. It provides an immediate top-level view of our network's health, showing total flows processed, active alerts, and any critical risks identified."

**Step 2: Uploading a PCAP (60s)**
- *Action*: Navigate to **Analyze** in the sidebar. Click "Select PCAP File" and choose `test_traffic.pcap`. Click **Upload and Analyze**.
- *Script*: "I'm now going to upload a raw packet capture file. Once I click upload, the React frontend streams the file to our FastAPI backend. The backend immediately queues it for asynchronous processing. Notice the 'PROCESSING' status."
- *(Wait for it to say COMPLETED, usually ~16 seconds)*
- *Script*: "The pipeline has finished. In those 16 seconds, the system parsed the packets, constructed network flows, ran our scikit-learn ML model over the features, executed our deterministic threat rules, and persisted the results to SQLite."

**Step 3: Inspecting Traffic (60s)**
- *Action*: Click on the **Traffic** tab in the sidebar. Sort or point out an anomalous row.
- *Script*: "Here is the raw output of our parsing. Instead of individual packets, we are looking at 5-Tuple flows. Notice the flow duration and byte counts. The column on the right shows the ML model's prediction: NORMAL or ANOMALY. This specific flow was flagged as a statistical outlier by the Isolation Forest."

**Step 4: Inspecting Security Alerts (60s)**
- *Action*: Click on the **Alerts** tab.
- *Script*: "While anomalies are interesting, they aren't always attacks. Our Threat Engine acts as a second layer of verification. Here, you see deterministic rules that fired—such as a Port Scan or Traffic Flood. Because this IP matched both our Threat Rule AND was flagged as a statistical anomaly by the ML model, the Risk Engine assigned it a CRITICAL severity."

**Step 5: Status Management (30s)**
- *Action*: Click on an alert to view its details. Change the status drop-down from 'NEW' to 'REVIEWED'.
- *Script*: "Security analysts can investigate the exact evidence that triggered this alert and update its status to 'REVIEWED' or 'DISMISSED', allowing the team to manage alert fatigue directly from the dashboard."

**Step 6: Analysis History & ML Metrics (60s)**
- *Action*: Click on **History**, then click on **ML Metrics**.
- *Script*: "Finally, we maintain a complete historical ledger of all analysis sessions. Under ML Metrics, we can see the live evaluation of our model, proving that the system dynamically tracks its own Confusion Matrix based on the Isolation Forest's outputs."

### 3. Conclusion (10s)
- *Script*: "This concludes the demonstration of NetSentinel. Thank you."
