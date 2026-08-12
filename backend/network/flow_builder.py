import logging
from typing import Dict
from backend.schemas.network import PacketDict, FlowDict

logger = logging.getLogger(__name__)

class FlowBuilder:
    """
    Constructs bidirectional network flows from parsed packets.
    """
    def __init__(self):
        self.flows: Dict[str, FlowDict] = {}
        logger.info("Flow construction started")

    def _generate_flow_key(self, packet: PacketDict) -> str:
        """
        Generates a bidirectional flow key.
        Sorts IPs and ports so that src->dst and dst->src map to the same key.
        """
        ip1, ip2 = packet.source_ip, packet.destination_ip
        port1, port2 = packet.source_port, packet.destination_port
        
        ip1_str = str(ip1) if ip1 else "None"
        ip2_str = str(ip2) if ip2 else "None"
        port1_str = str(port1) if port1 is not None else "None"
        port2_str = str(port2) if port2 is not None else "None"

        if ip1_str > ip2_str:
            ip1_str, ip2_str = ip2_str, ip1_str
            port1_str, port2_str = port2_str, port1_str
        elif ip1_str == ip2_str:
            if port1_str > port2_str:
                port1_str, port2_str = port2_str, port1_str

        return f"{ip1_str}:{port1_str}-{ip2_str}:{port2_str}-{packet.protocol}"

    def add_packet(self, packet: PacketDict):
        """
        Adds a single packet to the corresponding flow.
        """
        if packet.source_ip is None and packet.destination_ip is None:
            return

        flow_key = self._generate_flow_key(packet)

        if flow_key not in self.flows:
            self.flows[flow_key] = FlowDict(
                flow_id=flow_key,
                start_time=packet.timestamp,
                end_time=packet.timestamp,
                source_ip=packet.source_ip or "None",
                destination_ip=packet.destination_ip or "None",
                source_port=packet.source_port or 0,
                destination_port=packet.destination_port or 0,
                protocol=packet.protocol,
                packet_count=1,
                total_bytes=packet.packet_length,
                flow_duration=0.0,
                packets_per_second=0.0,
                bytes_per_second=0.0,
                average_packet_size=float(packet.packet_length)
            )
        else:
            flow = self.flows[flow_key]
            flow.end_time = max(flow.end_time, packet.timestamp)
            flow.start_time = min(flow.start_time, packet.timestamp)
            flow.packet_count += 1
            flow.total_bytes += packet.packet_length

    def get_flows(self) -> Dict[str, FlowDict]:
        """
        Finalizes flow statistics and returns all flows.
        """
        for flow in self.flows.values():
            flow.flow_duration = max(0.0, flow.end_time - flow.start_time)
            
            # Avoid division by zero for rates
            duration_for_rate = flow.flow_duration if flow.flow_duration > 0 else 1.0
            
            flow.packets_per_second = flow.packet_count / duration_for_rate
            flow.bytes_per_second = flow.total_bytes / duration_for_rate
            
            flow.average_packet_size = flow.total_bytes / flow.packet_count if flow.packet_count > 0 else 0.0

        logger.info(f"Flow construction completed. Total flows: {len(self.flows)}")
        return self.flows
