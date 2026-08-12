from sqlalchemy.orm import Session
from sqlalchemy import func
from backend.database.models import AnalysisSession, TrafficRecord, SecurityAlert

class StatisticsService:
    def __init__(self, db: Session, clerk_user_id: str = None):
        self.db = db
        self.clerk_user_id = clerk_user_id
        
    def get_dashboard_stats(self, analysis_session_id: int = None):
        if analysis_session_id is None:
            # Default to the latest COMPLETED session
            query = self.db.query(AnalysisSession).filter(AnalysisSession.status == "COMPLETED")
            if self.clerk_user_id:
                query = query.filter(AnalysisSession.clerk_user_id == self.clerk_user_id)
            session = query.order_by(AnalysisSession.id.desc()).first()
        else:
            query = self.db.query(AnalysisSession).filter(AnalysisSession.id == analysis_session_id)
            if self.clerk_user_id:
                query = query.filter(AnalysisSession.clerk_user_id == self.clerk_user_id)
            session = query.first()
            
        if not session:
            # If no session exists, return an empty state dashboard
            return {
                "total_flows": 0,
                "normal_flows": 0,
                "anomalous_flows": 0,
                "total_alerts": 0,
                "high_risk_alerts": 0,
                "medium_risk_alerts": 0,
                "low_risk_alerts": 0,
                "protocol_distribution": {},
                "threat_distribution": {}
            }
            
        # Scope stats to the specific session
        total_flows = session.total_flows
        normal_flows = session.normal_flows
        anomalous_flows = session.anomalous_flows
        total_alerts = session.alert_count
        
        # Risk distribution for the session
        high_risk_alerts = self.db.query(SecurityAlert).filter(
            SecurityAlert.analysis_session_id == session.id,
            SecurityAlert.risk_level.in_(["HIGH", "CRITICAL"])
        ).count()
        
        medium_risk_alerts = self.db.query(SecurityAlert).filter(
            SecurityAlert.analysis_session_id == session.id,
            SecurityAlert.risk_level == "MEDIUM"
        ).count()
        
        low_risk_alerts = self.db.query(SecurityAlert).filter(
            SecurityAlert.analysis_session_id == session.id,
            SecurityAlert.risk_level == "LOW"
        ).count()
        
        # Protocol Distribution for the session
        protocols = self.db.query(TrafficRecord.protocol, func.count(TrafficRecord.id)).filter(
            TrafficRecord.analysis_session_id == session.id
        ).group_by(TrafficRecord.protocol).all()
        protocol_distribution = {proto: count for proto, count in protocols} if protocols else {}
        
        # Threat Distribution for the session
        threats = self.db.query(SecurityAlert.alert_type, func.count(SecurityAlert.id)).filter(
            SecurityAlert.analysis_session_id == session.id
        ).group_by(SecurityAlert.alert_type).all()
        threat_distribution = {threat: count for threat, count in threats} if threats else {}
        
        return {
            "total_flows": total_flows,
            "normal_flows": normal_flows,
            "anomalous_flows": anomalous_flows,
            "total_alerts": total_alerts,
            "high_risk_alerts": high_risk_alerts,
            "medium_risk_alerts": medium_risk_alerts,
            "low_risk_alerts": low_risk_alerts,
            "protocol_distribution": protocol_distribution,
            "threat_distribution": threat_distribution
        }
