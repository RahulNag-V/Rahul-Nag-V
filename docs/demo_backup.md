# NetSentinel Demonstration Contingency Plan

This document provides a fallback script during the live college demonstration in the event that environmental factors cause application components to fail.

## 1. Backend Fails to Start
**What happened**: The FastAPI server refuses to boot due to port conflicts or missing environment modules.
**What to do**: Terminate any process on port 8000. Use `taskkill /IM python.exe /F` if necessary. Restart with `.\venv\Scripts\python -m uvicorn backend.main:app`.
**What screenshot/result can be shown**: Pre-recorded `GET /api/dashboard` JSON response proving backend logic exists, or rely on the `pytest` output showing the 39 passing tests covering the backend endpoints.

## 2. Frontend Fails to Start
**What happened**: `npm run dev` fails or Vite gets stuck on building.
**What to do**: Verify you are in the `frontend/` directory. Run `npm ci` once more. Ensure Node v18+ is being used.
**What screenshot/result can be shown**: Show the statically built `dist/` directory generated during the Phase 15 compilation test. Show screenshots of the Dashboard UI previously recorded in the `docs/` folder.

## 3. PCAP Processing Takes Too Long
**What happened**: Uploading a large live PCAP causes the UI to hang in the `PROCESSING` state for longer than 60 seconds, risking demo time limits.
**What to do**: Stop waiting. The polling mechanism will not crash. Navigate directly to the `Analysis History` page and open a previously computed session (e.g., Session 1 or 2) that contains immediate historical data.
**What screenshot/result can be shown**: Use the pre-computed Session History tables which already hold Traffic and Alert insights to continue the conceptual flow of the presentation.

## 4. Database Unavailable
**What happened**: SQLite throws an OperationalError regarding locks (`netsentinel.db is locked`).
**What to do**: The FastAPI background worker may still be finalizing an extraction chunk. Wait 5 seconds and refresh. If it persists, restart the backend server which clears file locks.
**What screenshot/result can be shown**: Show the unit tests related to Database persistence mapping (`tests/integration/test_end_to_end.py`) to prove the application conceptually fulfills this requirement.

## 5. Model Unavailable
**What happened**: The `IsolationForest` model file is accidentally moved, corrupted, or deleted before inference.
**What to do**: Ensure `ml_engine/models/` is not empty. Re-run `python scripts/generate_kdd_dataset.py` followed by `python -m ml_engine.training.train_model` to regenerate it live, which takes ~30 seconds.
**What screenshot/result can be shown**: Show the pre-compiled `results.json` mapping in the ML Metrics UI, which remains static and cache-available even if the `.joblib` model binary is temporarily missing.
