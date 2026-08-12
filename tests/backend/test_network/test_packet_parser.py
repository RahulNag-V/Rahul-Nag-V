import pytest
from scapy.all import IP, TCP, UDP, ICMP, DNS, ARP, Ether
from backend.network.packet_parser import parse_packet

def test_parse_tcp_packet():
    packet = Ether()/IP(src="192.168.1.1", dst="192.168.1.2")/TCP(sport=12345, dport=80, flags="S")
    packet.time = 1600000000.0
    parsed = parse_packet(packet)
    assert parsed.source_ip == "192.168.1.1"
    assert parsed.destination_ip == "192.168.1.2"
    assert parsed.source_port == 12345
    assert parsed.destination_port == 80
    assert parsed.protocol == "TCP"
    assert "S" in parsed.tcp_flags
    assert parsed.timestamp == 1600000000.0

def test_parse_udp_packet():
    packet = Ether()/IP(src="10.0.0.1", dst="10.0.0.2")/UDP(sport=53, dport=53)
    packet.time = 1600000001.0
    parsed = parse_packet(packet)
    assert parsed.protocol == "UDP"
    assert parsed.source_port == 53

def test_parse_dns_packet():
    packet = Ether()/IP(src="1.1.1.1", dst="2.2.2.2")/UDP(sport=123, dport=53)/DNS()
    packet.time = 1600000002.0
    parsed = parse_packet(packet)
    assert parsed.protocol == "DNS"

def test_parse_arp_packet():
    packet = Ether()/ARP(psrc="192.168.1.5", pdst="192.168.1.6")
    packet.time = 1600000003.0
    parsed = parse_packet(packet)
    assert parsed.protocol == "ARP"
    assert parsed.source_ip == "192.168.1.5"
    assert parsed.destination_ip == "192.168.1.6"

def test_parse_missing_fields():
    packet = Ether()
    packet.time = 1600000004.0
    parsed = parse_packet(packet)
    assert parsed.protocol == "OTHER"
    assert parsed.source_ip is None
    assert parsed.source_port is None
