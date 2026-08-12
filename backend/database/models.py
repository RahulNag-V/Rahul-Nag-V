from sqlalchemy import Column, Integer, String, Float, ForeignKey, DateTime, Boolean, JSON
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from backend.database.database import Base

class AnalysisSession(Base):
    __tablename__ = "analysis_sessions"

    id = Column(Integer, primary_key=True, index=True)
    clerk_user_id = Column(String, index=True, nullable=True) # nullable=True for backwards compatibility
    filename = Column(String, index=True)
    
    started_at = Column(DateTime(timezone=True), server_default=func.now())
    completed_at = Column(DateTime(timezone=True), nullable=True)
    
    total_packets = Column(Integer, default=0)
    total_bytes = Column(Integer, default=0)
    total_flows = Column(Integer, default=0)
    
    normal_flows = Column(Integer, default=0)
    anomalous_flows = Column(Integer, default=0)
    
    alert_count = Column(Integer, default=0)
    
    status = Column(String, default="PROCESSING") # PROCESSING, COMPLETED, FAILED
    error_message = Column(String, nullable=True)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    traffic_records = relationship("TrafficRecord", back_populates="session", cascade="all, delete-orphan")
    security_alerts = relationship("SecurityAlert", back_populates="session", cascade="all, delete-orphan")


class TrafficRecord(Base):
    __tablename__ = "traffic_records"

    id = Column(Integer, primary_key=True, index=True)
    analysis_session_id = Column(Integer, ForeignKey("analysis_sessions.id"))
    
    timestamp = Column(Float)
    flow_id = Column(String, index=True)
    
    source_ip = Column(String, index=True)
    destination_ip = Column(String, index=True)
    source_port = Column(Integer)
    destination_port = Column(Integer)
    protocol = Column(String, index=True)
    
    packet_count = Column(Integer)
    total_bytes = Column(Integer)
    flow_duration = Column(Float)
    average_packet_size = Column(Float)
    packets_per_second = Column(Float)
    bytes_per_second = Column(Float)
    
    prediction = Column(String, index=True) # NORMAL, ANOMALY
    anomaly_score = Column(Float)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    session = relationship("AnalysisSession", back_populates="traffic_records")
    # One traffic record might spawn multiple alerts, but an alert generally maps to a flow or a session
    alerts = relationship("SecurityAlert", back_populates="traffic")


class SecurityAlert(Base):
    __tablename__ = "security_alerts"

    id = Column(Integer, primary_key=True, index=True)
    analysis_session_id = Column(Integer, ForeignKey("analysis_sessions.id"))
    traffic_id = Column(Integer, ForeignKey("traffic_records.id"), nullable=True)
    
    timestamp = Column(Float)
    
    alert_type = Column(String, index=True)
    rule_name = Column(String)
    
    source_ip = Column(String, index=True)
    destination_ip = Column(String, index=True)
    
    severity = Column(String, index=True)
    confidence = Column(Float)
    
    risk_score = Column(Integer)
    risk_level = Column(String, index=True)
    
    status = Column(String, default="OPEN", index=True) # OPEN, REVIEWED, RESOLVED
    description = Column(String)
    
    # Store evidence list as JSON
    evidence = Column(JSON, default=list)
    
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    session = relationship("AnalysisSession", back_populates="security_alerts")
    traffic = relationship("TrafficRecord", back_populates="alerts")
