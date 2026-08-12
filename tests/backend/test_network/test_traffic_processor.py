import pytest
from scapy.all import wrpcap, Ether, IP, TCP, UDP
from backend.network.traffic_processor import analyze_pcap

@pytest.fixture
def sample_pcap(tmp_path):
    pcap_file = tmp_path / "sample.pcap"
    packets = [
        Ether()/IP(src="10.0.0.1", dst="10.0.0.2")/TCP(sport=111, dport=222),
        Ether()/IP(src="10.0.0.2", dst="10.0.0.1")/TCP(sport=222, dport=111),
        Ether()/IP(src="192.168.1.1", dst="192.168.1.2")/UDP(sport=53, dport=53)
    ]
    for i, pkt in enumerate(packets):
        pkt.time = 1000.0 + i
    wrpcap(str(pcap_file), packets)
    return str(pcap_file)

def test_analyze_pcap(sample_pcap):
    result = analyze_pcap(sample_pcap)
    assert result.metadata.filename == "sample.pcap"
    assert result.packet_statistics.total_packets == 3
    assert result.flow_statistics.total_flows == 2
    assert result.protocol_statistics.TCP == 2
    assert result.protocol_statistics.UDP == 1
    assert result.protocol_statistics.ICMP == 0

def test_analyze_pcap_not_found():
    with pytest.raises(FileNotFoundError):
        analyze_pcap("nonexistent.pcap")

def test_analyze_empty_pcap(tmp_path):
    empty_pcap = tmp_path / "empty.pcap"
    wrpcap(str(empty_pcap), [])
    result = analyze_pcap(str(empty_pcap))
    assert result.packet_statistics.total_packets == 0
    assert result.flow_statistics.total_flows == 0
