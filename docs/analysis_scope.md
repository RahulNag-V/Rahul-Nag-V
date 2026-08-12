# Analysis Scope and Data Isolation

## Overview

NetSentinel is designed to process and analyze multiple independent PCAP files over time. To ensure that users can understand the precise results of a specific capture, NetSentinel implements strict **Analysis Session Isolation**.

This means that traffic records, security alerts, and dashboard statistics from one PCAP upload (Analysis A) are completely isolated from those of another upload (Analysis B).

## The Default Scope (Latest Analysis)

By default, the following pages will **only display data from the most recently completed PCAP analysis**:

- **Dashboard**: Displays KPIs, charts, and top threats for the latest upload.
- **Traffic Explorer**: Shows individual traffic records for the latest upload.
- **Security Alerts**: Shows the generated security threats for the latest upload.

If no analysis has been performed yet, or if all data has been cleared, these pages will gracefully show an empty state (e.g., 0 flows, 0 alerts).

## Viewing Historical Data

NetSentinel maintains a persistent history of all past analyses in the database. 

To view the results of a previous PCAP:
1. Navigate to the **Analysis History** page.
2. Click on the row corresponding to the historical analysis session.
3. You will be routed back to the Dashboard, which will now be strictly scoped to that historical analysis session.
4. You can freely navigate to the **Traffic** or **Alerts** tabs, which will inherit this scope (using the `?session_id=` URL parameter) and show only the traffic/alerts for that historical session.

## Clear Data Behavior

The **Clear Data** button located on the Dashboard completely purges all analysis data from the application database. This operation is performed with strict relational integrity using SQL cascading deletions.

### Deletion Order
When the clear operation is triggered, the backend deletes all `AnalysisSession` records. Because of the `cascade="all, delete-orphan"` foreign-key constraints defined in the database schema:

1. `TrafficRecord` rows belonging to the sessions are automatically deleted.
2. `SecurityAlert` rows belonging to the sessions are automatically deleted.
3. The `AnalysisSession` records themselves are removed.

**What is NOT deleted:**
- The ML model and its weights (`.pkl` or `.joblib` files).
- Backend configuration files (`.env`).
- Threat detection rules or source code.
- Frontend React code.

After a successful clear operation, the application state returns to zero and is ready for fresh PCAP uploads.
