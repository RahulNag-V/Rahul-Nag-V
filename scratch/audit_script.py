import os
from backend.services.analysis_service import AnalysisService
from backend.database.database import SessionLocal
from backend.database.models import SecurityAlert, AnalysisSession, TrafficRecord

def analyze_pcap():
    db = SessionLocal()
    session_id = 9999
    
    # Cleanup previous
    db.query(SecurityAlert).filter(SecurityAlert.analysis_session_id == session_id).delete()
    db.query(TrafficRecord).filter(TrafficRecord.analysis_session_id == session_id).delete()
    db.query(AnalysisSession).filter(AnalysisSession.id == session_id).delete()
    db.commit()
    
    # Create session
    session = AnalysisSession(id=session_id, filename="netsentinel_validation_copy.pcap")
    db.add(session)
    db.commit()
    
    pcap_path = "tests/fixtures/netsentinel_validation_copy.pcap"
    
    # Run analysis
    service = AnalysisService(db)
    service.run_pipeline(pcap_path, session_id)
    
    # Get stats
    session = db.query(AnalysisSession).filter(AnalysisSession.id == session_id).first()
    alerts = db.query(SecurityAlert).filter(SecurityAlert.analysis_session_id == session_id).all()
    
    print(f"Total flows: {session.total_flows}")
    print(f"Normal flows: {session.normal_flows}")
    print(f"Anomalous flows: {session.anomalous_flows}")
    
    port_scans = len([a for a in alerts if a.alert_type == "POSSIBLE_PORT_SCAN"])
    floods = len([a for a in alerts if a.alert_type == "POSSIBLE_TRAFFIC_FLOOD"])
    
    print(f"Port Scan: {port_scans}")
    print(f"Traffic Flood: {floods}")
    print(f"Other rules: {len(alerts) - port_scans - floods}")
    
    for a in alerts:
        print(f"Alert: {a.alert_type}, Source: {a.source_ip}, Risk: {a.risk_score}")

if __name__ == "__main__":
    analyze_pcap()
