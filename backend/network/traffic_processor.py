import os
import logging
from datetime import datetime, timezone

from backend.schemas.network import (
    AnalysisResult,
    AnalysisMetadata,
    PacketStatistics,
    FlowStatistics,
    ProtocolStatistics
)
from backend.network.packet_parser import read_pcap
from backend.network.flow_builder import FlowBuilder

logger = logging.getLogger(__name__)

def analyze_pcap(file_path: str) -> AnalysisResult:
    """
    Orchestrates the network analysis pipeline for a given PCAP file.
    Reads packets, builds flows, and calculates statistics.
    """
    logger.info(f"Analysis started for {file_path}")
    started_at = datetime.now(timezone.utc).isoformat()
    
    if not os.path.exists(file_path):
        logger.error(f"File not found: {file_path}")
        raise FileNotFoundError(f"File not found: {file_path}")
        
    flow_builder = FlowBuilder()
    
    total_packets = 0
    total_bytes = 0
    protocol_counts = {
        "TCP": 0, "UDP": 0, "ICMP": 0, "ARP": 0, "DNS": 0, "OTHER": 0
    }
    
    # Process packets
    for packet in read_pcap(file_path):
        total_packets += 1
        total_bytes += packet.packet_length
        
        # Update protocol stats
        proto = packet.protocol
        if proto in protocol_counts:
            protocol_counts[proto] += 1
        else:
            protocol_counts["OTHER"] += 1
            
        # Add to flows
        flow_builder.add_packet(packet)
        
    flows = flow_builder.get_flows()
    total_flows = len(flows)
    
    # Compute flow statistics
    total_flow_duration = sum(f.flow_duration for f in flows.values())
    avg_flow_duration = total_flow_duration / total_flows if total_flows > 0 else 0.0
    
    avg_packet_size = total_bytes / total_packets if total_packets > 0 else 0.0
    
    completed_at = datetime.now(timezone.utc).isoformat()
    
    result = AnalysisResult(
        metadata=AnalysisMetadata(
            filename=os.path.basename(file_path),
            started_at=started_at,
            completed_at=completed_at
        ),
        packet_statistics=PacketStatistics(
            total_packets=total_packets,
            total_bytes=total_bytes
        ),
        flow_statistics=FlowStatistics(
            total_flows=total_flows,
            average_flow_duration=avg_flow_duration,
            average_packet_size=avg_packet_size
        ),
        protocol_statistics=ProtocolStatistics(
            TCP=protocol_counts["TCP"],
            UDP=protocol_counts["UDP"],
            ICMP=protocol_counts["ICMP"],
            ARP=protocol_counts["ARP"],
            DNS=protocol_counts["DNS"],
            OTHER=protocol_counts["OTHER"]
        ),
        flows=flows
    )
    
    logger.info(f"Analysis completed for {file_path}")
    return result
