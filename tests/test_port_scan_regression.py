import pytest
from scapy.all import Ether, IP, TCP, wrpcap
import os
import tempfile
from backend.services.analysis_service import AnalysisService
from backend.database.database import SessionLocal
from backend.database.models import SecurityAlert, AnalysisSession

def generate_temp_pcap(packets):
    fd, path = tempfile.mkstemp(suffix=".pcap")
    os.close(fd)
    wrpcap(path, packets)
    return path

def create_session(db, session_id):
    session = AnalysisSession(id=session_id, filename="test.pcap")
    db.add(session)
    db.commit()

def test_single_scan():
    db = SessionLocal()
    try:
        create_session(db, 9991)
        packets = []
        base_time = 1000.0
        for port in range(1, 11):
            pkt = Ether() / IP(src="10.0.0.50", dst="10.0.0.5") / TCP(sport=54321, dport=port, flags="S")
            pkt.time = base_time + (port * 0.01)
            packets.append(pkt)
            
        pcap_path = generate_temp_pcap(packets)
        
        service = AnalysisService(db)
        service.run_pipeline(pcap_path, 9991)
        
        alerts = db.query(SecurityAlert).filter(SecurityAlert.analysis_session_id == 9991).all()
        assert len(alerts) == 1
        assert alerts[0].alert_type == "POSSIBLE_PORT_SCAN"
    finally:
        db.query(SecurityAlert).filter(SecurityAlert.analysis_session_id == 9991).delete()
        db.query(AnalysisSession).filter(AnalysisSession.id == 9991).delete()
        db.commit()
        db.close()
        try:
            os.remove(pcap_path)
        except FileNotFoundError:
            pass

def test_normal_traffic():
    db = SessionLocal()
    try:
        create_session(db, 9992)
        packets = []
        base_time = 1000.0
        pkt = Ether() / IP(src="10.0.0.50", dst="10.0.0.5") / TCP(sport=54321, dport=80, flags="S")
        pkt.time = base_time
        packets.append(pkt)
        
        pcap_path = generate_temp_pcap(packets)
        
        service = AnalysisService(db)
        service.run_pipeline(pcap_path, 9992)
        
        alerts = db.query(SecurityAlert).filter(SecurityAlert.analysis_session_id == 9992).all()
        assert len(alerts) == 0
    finally:
        db.query(SecurityAlert).filter(SecurityAlert.analysis_session_id == 9992).delete()
        db.query(AnalysisSession).filter(AnalysisSession.id == 9992).delete()
        db.commit()
        db.close()
        try:
            os.remove(pcap_path)
        except FileNotFoundError:
            pass

def test_two_independent_scans():
    db = SessionLocal()
    try:
        create_session(db, 9993)
        packets = []
        base_time = 1000.0
        for port in range(1, 11):
            pkt = Ether() / IP(src="10.0.0.50", dst="10.0.0.5") / TCP(sport=54321, dport=port, flags="S")
            pkt.time = base_time + (port * 0.01)
            packets.append(pkt)
            
        for port in range(1, 11):
            pkt = Ether() / IP(src="10.0.0.60", dst="10.0.0.5") / TCP(sport=54321, dport=port, flags="S")
            pkt.time = base_time + (port * 0.01)
            packets.append(pkt)
            
        pcap_path = generate_temp_pcap(packets)
        
        service = AnalysisService(db)
        service.run_pipeline(pcap_path, 9993)
        
        alerts = db.query(SecurityAlert).filter(SecurityAlert.analysis_session_id == 9993).all()
        assert len(alerts) == 2
        sources = {a.source_ip for a in alerts}
        assert sources == {"10.0.0.50", "10.0.0.60"}
    finally:
        db.query(SecurityAlert).filter(SecurityAlert.analysis_session_id == 9993).delete()
        db.query(AnalysisSession).filter(AnalysisSession.id == 9993).delete()
        db.commit()
        db.close()
        try:
            os.remove(pcap_path)
        except FileNotFoundError:
            pass
