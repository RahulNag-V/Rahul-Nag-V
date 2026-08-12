import os
import time
from scapy.all import Ether, IP, TCP, UDP, wrpcap

def generate_sample_pcap(filepath):
    # Deterministic test data
    packets = []
    base_time = 1000.0  # static time for reproducibility
    
    # 1. normal TCP traffic
    p1 = Ether(src="00:11:22:33:44:55", dst="aa:bb:cc:dd:ee:ff") / IP(src="192.168.1.10", dst="93.184.216.34") / TCP(sport=12345, dport=80, flags="S")
    p1.time = base_time
    p2 = Ether(src="aa:bb:cc:dd:ee:ff", dst="00:11:22:33:44:55") / IP(src="93.184.216.34", dst="192.168.1.10") / TCP(sport=80, dport=12345, flags="SA")
    p2.time = base_time + 0.01
    p3 = Ether(src="00:11:22:33:44:55", dst="aa:bb:cc:dd:ee:ff") / IP(src="192.168.1.10", dst="93.184.216.34") / TCP(sport=12345, dport=80, flags="A")
    p3.time = base_time + 0.02
    packets.extend([p1, p2, p3])

    # 2. UDP/DNS-like traffic
    p4 = Ether() / IP(src="192.168.1.10", dst="8.8.8.8") / UDP(sport=12345, dport=53)
    p4.time = base_time + 0.1
    p5 = Ether() / IP(src="8.8.8.8", dst="192.168.1.10") / UDP(sport=53, dport=12345)
    p5.time = base_time + 0.15
    packets.extend([p4, p5])

    # 3. synthetic port-scan pattern
    for port in range(1, 11):
        pkt = Ether() / IP(src="10.0.0.50", dst="10.0.0.5") / TCP(sport=54321, dport=port, flags="S")
        pkt.time = base_time + 0.2 + (port * 0.01)
        packets.append(pkt)

    # 4. controlled high-rate TCP traffic (flood)
    flood_start_time = base_time + 1.0
    for i in range(2000):
        pkt = Ether() / IP(src="192.168.1.50", dst="192.168.1.100") / TCP(sport=1234, dport=80, flags="S")
        pkt.time = flood_start_time + (i * 0.0001)  # 10,000 pps
        packets.append(pkt)

    os.makedirs(os.path.dirname(filepath), exist_ok=True)
    wrpcap(filepath, packets)
    print(f"Generated {filepath} with {len(packets)} packets")

if __name__ == "__main__":
    generate_sample_pcap("data/sample_pcaps/netsentinel_demo_traffic.pcap")
