import os
from scapy.all import Ether, IP, TCP, UDP, wrpcap

def generate_sample_pcap(filepath):
    # Deterministic test data
    # 1. Normal traffic (HTTP GET)
    p1 = Ether(src="00:11:22:33:44:55", dst="aa:bb:cc:dd:ee:ff") / IP(src="192.168.1.10", dst="93.184.216.34") / TCP(sport=12345, dport=80, flags="S")
    p2 = Ether(src="aa:bb:cc:dd:ee:ff", dst="00:11:22:33:44:55") / IP(src="93.184.216.34", dst="192.168.1.10") / TCP(sport=80, dport=12345, flags="SA")
    p3 = Ether(src="00:11:22:33:44:55", dst="aa:bb:cc:dd:ee:ff") / IP(src="192.168.1.10", dst="93.184.216.34") / TCP(sport=12345, dport=80, flags="A")

    # 2. Possible port scan (many SYN packets to different ports)
    scan_packets = []
    for port in range(1, 20):
        scan_packets.append(Ether() / IP(src="10.0.0.5", dst="192.168.1.100") / TCP(sport=54321, dport=port, flags="S"))

    # 3. Possible UDP Flood (many UDP packets)
    flood_packets = []
    for _ in range(50):
        flood_packets.append(Ether() / IP(src="192.168.1.50", dst="192.168.1.100") / UDP(sport=1234, dport=80))
        
    packets = [p1, p2, p3] + scan_packets + flood_packets
    wrpcap(filepath, packets)
    print(f"Generated {filepath} with {len(packets)} packets")

if __name__ == "__main__":
    generate_sample_pcap("data/sample_pcaps/test_traffic.pcap")
