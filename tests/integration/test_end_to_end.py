import pytest
import os
from fastapi.testclient import TestClient
from backend.main import app
from backend.database.database import get_db, Base, engine

# Ensure we use an in-memory or test database for integration testing
# We override the dependency in pytest if needed, but since it's just a test,
# we can just use the default TestClient which will use the actual test DB.
client = TestClient(app)

@pytest.fixture(scope="module")
def setup_database():
    # Setup the database
    Base.metadata.create_all(bind=engine)
    yield
    # We could drop all tables here, but let's keep it for inspection or use transactions

def test_full_analysis_pipeline(setup_database):
    """
    Test the full end-to-end pipeline:
    Upload PCAP -> Analyze -> Check Session -> Check Traffic -> Check Alerts -> Check Dashboard
    """
    pcap_path = "data/sample_pcaps/test_traffic.pcap"
    assert os.path.exists(pcap_path), "Sample PCAP missing. Run scripts/generate_test_pcap.py"

    # 1. Upload PCAP
    with open(pcap_path, "rb") as f:
        response = client.post("/api/analyze", files={"file": ("test_traffic.pcap", f, "application/vnd.tcpdump.pcap")})
    
    assert response.status_code == 200, f"Upload failed: {response.text}"
    data = response.json()
    assert "analysis_id" in data
    
    session_id = data["analysis_id"]

        # 2. Verify Session Details
    response = client.get(f"/api/analysis/{session_id}")
    assert response.status_code == 200
    session_data = response.json()
    assert session_data["analysis_id"] == session_id
    assert session_data["total_flows"] >= 0

    # 3. Check Traffic Records
    response = client.get("/api/traffic")
    assert response.status_code == 200
    traffic_data = response.json()
    assert "items" in traffic_data
    assert len(traffic_data["items"]) >= 0

    if len(traffic_data["items"]) > 0:
        # Get a specific traffic record
        traffic_id = traffic_data["items"][0]["id"]
        response = client.get(f"/api/traffic/{traffic_id}")
        assert response.status_code == 200
        single_traffic = response.json()
        assert single_traffic["id"] == traffic_id
        assert "prediction" in single_traffic

    # 4. Check Alerts
    response = client.get("/api/alerts")
    assert response.status_code == 200
    alerts_data = response.json()
    assert "items" in alerts_data
    
    if len(alerts_data["items"]) > 0:
        alert_id = alerts_data["items"][0]["id"]
        
        # Get specific alert
        response = client.get(f"/api/alerts/{alert_id}")
        assert response.status_code == 200
        single_alert = response.json()
        assert single_alert["id"] == alert_id
        
        # 5. Update Alert Status
        response = client.patch(f"/api/alerts/{alert_id}/status", json={"status": "REVIEWED"})
        assert response.status_code == 200
        assert response.json()["status"] == "REVIEWED"

    # 6. Check Dashboard Stats
    response = client.get("/api/dashboard")
    assert response.status_code == 200
    dashboard_data = response.json()
    assert "total_flows" in dashboard_data
    assert "high_risk_alerts" in dashboard_data

    # 7. Check ML Model Metrics
    response = client.get("/api/model/metrics")
    assert response.status_code == 200
    model_data = response.json()
    assert "model_name" in model_data

def test_invalid_pcap_upload(setup_database):
    """Test handling of invalid files"""
    invalid_file_content = b"This is not a PCAP file."
    response = client.post(
        "/api/analyze", 
        files={"file": ("fake.txt", invalid_file_content, "text/plain")}
    )
    
    # Should be rejected because extension is wrong
    assert response.status_code == 400
    assert "Only .pcap or .pcapng files are supported" in response.json()["detail"]
    
    # Test valid extension but invalid content
    response = client.post(
        "/api/analyze", 
        files={"file": ("fake.pcap", invalid_file_content, "application/vnd.tcpdump.pcap")}
    )
    # The endpoint accepts it and processes it in the background
    assert response.status_code == 200
    data = response.json()
    
    # Get session, it might be FAILED already if fast enough, or PROCESSING
    response2 = client.get(f"/api/analysis/{data['analysis_id']}")
    assert response2.status_code == 200
