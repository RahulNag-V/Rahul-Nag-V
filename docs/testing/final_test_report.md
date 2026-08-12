# NetSentinel Final Test Report

## Environment
Python: 3.14.0
pytest: 9.1.1
Node: v18+ (tested via vite build)
npm: 10+ (tested via npm ci)
OS: Windows (win32)

## Unit Tests
Passed: 39
Failed: 0

## Integration Tests
Passed: 2 (API routes and full pipeline e2e via pytest)
Failed: 0

## ML Tests
Passed: 4 (Feature extractor, predictions, cleaner, transformer)
Failed: 0

## Threat Tests
Passed: 6 (Alert builder, DNS anomaly, Port scan, Risk scoring, Threat detector, Traffic flood)
Failed: 0

## API Tests
Passed: 5 (API routing integrations)
Failed: 0

## Frontend Tests
Passed: 1 (Compilation passed cleanly, no JS TypeErrors in console during run)
Failed: 0

## End-to-End Tests
Passed: 2 Consecutive Live Runs via API (16.39 seconds, 16.31 seconds)
Failed: 0

## Performance
- **PCAP Size tested**: `test_traffic.pcap`
- **Flow count extracted**: 21 per run
- **Processing Time**: ~16.3 seconds (full backend network parsing + ML inference + database persistence)
- **Database Queries**: Fast lookup times using explicit ID indexing. No unbounded `SELECT *` without pagination observed in logs.

## Security Regression
PASS / FAIL
PASS. The system gracefully handled invalid PCAP schemas during testing and failed correctly without exposing internal directory structures.

## Overall Result
PASS
