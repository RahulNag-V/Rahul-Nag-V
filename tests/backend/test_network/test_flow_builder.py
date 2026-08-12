import pytest
from backend.schemas.network import PacketDict
from backend.network.flow_builder import FlowBuilder

def create_mock_packet(src_ip="1.1.1.1", dst_ip="2.2.2.2", sport=1000, dport=2000, proto="TCP", time=100.0, length=500):
    return PacketDict(
        timestamp=time,
        source_ip=src_ip,
        destination_ip=dst_ip,
        source_port=sport,
        destination_port=dport,
        protocol=proto,
        packet_length=length,
        tcp_flags="S"
    )

def test_single_packet_flow():
    builder = FlowBuilder()
    builder.add_packet(create_mock_packet())
    flows = builder.get_flows()
    assert len(flows) == 1
    flow = list(flows.values())[0]
    assert flow.packet_count == 1
    assert flow.total_bytes == 500
    assert flow.flow_duration == 0.0

def test_bidirectional_flow():
    builder = FlowBuilder()
    p1 = create_mock_packet(src_ip="1.1.1.1", dst_ip="2.2.2.2", sport=100, dport=200, time=1.0, length=100)
    p2 = create_mock_packet(src_ip="2.2.2.2", dst_ip="1.1.1.1", sport=200, dport=100, time=2.0, length=150)
    builder.add_packet(p1)
    builder.add_packet(p2)
    flows = builder.get_flows()
    assert len(flows) == 1
    flow = list(flows.values())[0]
    assert flow.packet_count == 2
    assert flow.total_bytes == 250
    assert flow.flow_duration == 1.0
    assert flow.packets_per_second == 2.0
    assert flow.bytes_per_second == 250.0

def test_different_flows():
    builder = FlowBuilder()
    p1 = create_mock_packet(src_ip="1.1.1.1", dst_ip="2.2.2.2", sport=100, dport=200, proto="TCP")
    p2 = create_mock_packet(src_ip="1.1.1.1", dst_ip="2.2.2.2", sport=100, dport=200, proto="UDP")
    builder.add_packet(p1)
    builder.add_packet(p2)
    assert len(builder.get_flows()) == 2
