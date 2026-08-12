from dataclasses import dataclass
from typing import Dict, Optional

@dataclass
class PacketDict:
    timestamp: float
    source_ip: Optional[str]
    destination_ip: Optional[str]
    source_port: Optional[int]
    destination_port: Optional[int]
    protocol: str
    packet_length: int
    tcp_flags: str

@dataclass
class FlowDict:
    flow_id: str
    start_time: float
    end_time: float
    source_ip: str
    destination_ip: str
    source_port: int
    destination_port: int
    protocol: str
    packet_count: int
    total_bytes: int
    flow_duration: float
    packets_per_second: float
    bytes_per_second: float
    average_packet_size: float

@dataclass
class AnalysisMetadata:
    filename: str
    started_at: str
    completed_at: str

@dataclass
class PacketStatistics:
    total_packets: int
    total_bytes: int

@dataclass
class FlowStatistics:
    total_flows: int
    average_flow_duration: float
    average_packet_size: float

@dataclass
class ProtocolStatistics:
    TCP: int = 0
    UDP: int = 0
    ICMP: int = 0
    ARP: int = 0
    DNS: int = 0
    OTHER: int = 0

@dataclass
class AnalysisResult:
    metadata: AnalysisMetadata
    packet_statistics: PacketStatistics
    flow_statistics: FlowStatistics
    protocol_statistics: ProtocolStatistics
    flows: Dict[str, FlowDict]
