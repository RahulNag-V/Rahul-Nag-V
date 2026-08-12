# System Architecture

NetSentinel follows a modular, three-tier architecture ensuring a strict separation of concerns.

The data flows sequentially: raw PCAPs are ingested by the backend, parsed into flows, enriched with ML predictions, evaluated by the threat engine, persisted in SQLite, and finally served to the React frontend via RESTful APIs.

*See diagrams/system_architecture.md for visual representation.*
