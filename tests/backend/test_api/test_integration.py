import pytest
import os
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool
from scapy.all import wrpcap, Ether, IP, TCP

from backend.main import app
from backend.database.database import Base, get_db
import backend.database.models

SQLALCHEMY_DATABASE_URL = "sqlite:///:memory:"

engine = create_engine(
    SQLALCHEMY_DATABASE_URL, 
    connect_args={"check_same_thread": False},
    poolclass=StaticPool
)
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base.metadata.create_all(bind=engine)

def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db
import backend.database.database
backend.database.database.SessionLocal = TestingSessionLocal

client = TestClient(app)

@pytest.fixture
def sample_pcap(tmp_path):
    pcap_file = tmp_path / "test.pcap"
    packets = [
        Ether()/IP(src="10.0.0.1", dst="10.0.0.2")/TCP(sport=111, dport=222)
    ]
    wrpcap(str(pcap_file), packets)
    return pcap_file

def test_full_pipeline_upload(sample_pcap):
    with client:
        with open(sample_pcap, "rb") as f:
            response = client.post("/api/analyze", files={"file": ("test.pcap", f, "application/vnd.tcpdump.pcap")})
            
        assert response.status_code == 200
        data = response.json()
        assert data["status"] == "PROCESSING"
        assert "analysis_id" in data
        
        analysis_id = data["analysis_id"]
        
        response = client.get(f"/api/analysis/{analysis_id}")
        assert response.status_code == 200
        session_data = response.json()
        
        assert session_data["status"] in ["PROCESSING", "COMPLETED", "FAILED"]
