import logging
import traceback
import os
from sqlalchemy.orm import Session
from backend.database.repositories.session_repository import SessionRepository
from backend.database.repositories.traffic_repository import TrafficRepository
from backend.database.repositories.alert_repository import AlertRepository

# Import domain modules
from backend.network.traffic_processor import analyze_pcap
from ml_engine.inference.predictor import Predictor
from backend.threat_engine.threat_detector import detect_threats

logger = logging.getLogger(__name__)

class AnalysisService:
    def __init__(self, db: Session):
        self.db = db
        self.session_repo = SessionRepository(db)
        self.traffic_repo = TrafficRepository(db)
        self.alert_repo = AlertRepository(db)
        self.predictor = Predictor() # Loads ML model

    def run_pipeline(self, pcap_path: str, session_id: int):
        """
        Runs the full analysis pipeline on a PCAP file and persists results.
        """
        try:
            # 1. Fetch DB Session
            db_session = self.session_repo.get_by_id(session_id)
            if not db_session:
                logger.error(f"Session {session_id} not found.")
                return
            # 2. Network Analysis
            logger.info(f"Starting network analysis for session {session_id}")
            analysis_result = analyze_pcap(pcap_path)
            
            # The network flow objects are currently structured objects (TrafficFlow dataclass),
            # but ML and Threat engine expect dictionaries.
            raw_flows = [flow.__dict__ for flow in analysis_result.flows.values()]
            
            if len(raw_flows) == 0:
                logger.info(f"PCAP parsed but contains 0 valid flows for session {session_id}")
                self.session_repo.update(session_id, {
                    "total_packets": analysis_result.packet_statistics.total_packets,
                    "total_bytes": analysis_result.packet_statistics.total_bytes,
                    "total_flows": 0,
                    "normal_flows": 0,
                    "anomalous_flows": 0,
                    "alert_count": 0,
                    "status": "COMPLETED"
                })
                try:
                    os.remove(pcap_path)
                except OSError:
                    pass
                return
            
            # 3. ML Inference
            logger.info(f"Running ML inference for {len(raw_flows)} flows")
            ml_predictions = self.predictor.predict_batch(raw_flows)
            
            # 4. Threat Detection
            logger.info("Running Threat Detection Engine")
            security_result = detect_threats(raw_flows, ml_predictions)
            
            # 5. Persist Traffic Records
            traffic_dicts = []
            normal_count = 0
            anomaly_count = 0
            
            for flow, ml_pred in zip(raw_flows, ml_predictions):
                pred_label = ml_pred["prediction"]
                if pred_label == "ANOMALY":
                    anomaly_count += 1
                else:
                    normal_count += 1
                    
                traffic_dicts.append({
                    "analysis_session_id": session_id,
                    "flow_id": flow.get("flow_id", ""),
                    "timestamp": flow.get("end_time", 0.0),
                    "source_ip": flow.get("source_ip", ""),
                    "destination_ip": flow.get("destination_ip", ""),
                    "source_port": flow.get("source_port", 0),
                    "destination_port": flow.get("destination_port", 0),
                    "protocol": flow.get("protocol", ""),
                    "packet_count": flow.get("packet_count", 0),
                    "total_bytes": flow.get("total_bytes", 0),
                    "flow_duration": flow.get("flow_duration", 0.0),
                    "average_packet_size": flow.get("average_packet_size", 0.0),
                    "packets_per_second": flow.get("packets_per_second", 0.0),
                    "bytes_per_second": flow.get("bytes_per_second", 0.0),
                    "prediction": pred_label,
                    "anomaly_score": ml_pred.get("anomaly_score", 0.0)
                })
                
            db_traffic_records = self.traffic_repo.create_batch(traffic_dicts)
            
            # Map flow_id to DB TrafficRecord.id
            flow_to_traffic_id = {record.flow_id: record.id for record in db_traffic_records}
            
            # 6. Persist Security Alerts
            alert_dicts = []
            for threat in security_result.threats:
                traffic_id = flow_to_traffic_id.get(threat.get("flow_id")) if threat.get("flow_id") else None
                alert_dicts.append({
                    "analysis_session_id": session_id,
                    "traffic_id": traffic_id,
                    "timestamp": threat.get("timestamp", 0.0),
                    "alert_type": threat.get("threat_type", ""),
                    "rule_name": threat.get("rule_name", ""),
                    "source_ip": threat.get("source_ip", ""),
                    "destination_ip": threat.get("destination_ip", ""),
                    "severity": threat.get("severity", ""),
                    "confidence": threat.get("confidence", 0.0),
                    "risk_score": security_result.risk_score,
                    "risk_level": security_result.risk_level,
                    "description": threat.get("evidence", [""])[0] if threat.get("evidence") else "",
                    "evidence": threat.get("evidence", [])
                })
                
            self.alert_repo.create_batch(alert_dicts)
            
            # 7. Update Session
            self.session_repo.update(session_id, {
                "total_packets": analysis_result.packet_statistics.total_packets,
                "total_bytes": analysis_result.packet_statistics.total_bytes,
                "total_flows": len(raw_flows),
                "normal_flows": normal_count,
                "anomalous_flows": anomaly_count,
                "alert_count": len(alert_dicts),
                "status": "COMPLETED"
            })
            
            # Cleanup temporary file
            try:
                os.remove(pcap_path)
            except OSError:
                logger.warning(f"Failed to remove temporary PCAP file: {pcap_path}")
                
            logger.info(f"Pipeline completed successfully for session {session_id}")
            
        except Exception as e:
            logger.error(f"Pipeline failed for session {session_id}: {str(e)}\n{traceback.format_exc()}")
            self.session_repo.update(session_id, {
                "status": "FAILED",
                "error_message": str(e)
            })
            
            try:
                os.remove(pcap_path)
            except OSError:
                pass
