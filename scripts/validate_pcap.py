import hashlib
from scapy.all import rdpcap, TCP, UDP

def validate(pcap_path):
    with open(pcap_path, "rb") as f:
        data = f.read()
        sha256 = hashlib.sha256(data).hexdigest()
        
    packets = rdpcap(pcap_path)
    
    tcp_count = sum(1 for p in packets if TCP in p)
    udp_count = sum(1 for p in packets if UDP in p)
    
    # Simple flow extraction based on 5-tuple (src, sport, dst, dport, proto)
    flows = set()
    for p in packets:
        if p.haslayer("IP"):
            proto = p["IP"].proto
            src = p["IP"].src
            dst = p["IP"].dst
            sport = 0
            dport = 0
            if p.haslayer(TCP):
                sport = p[TCP].sport
                dport = p[TCP].dport
            elif p.haslayer(UDP):
                sport = p[UDP].sport
                dport = p[UDP].dport
            
            flows.add((src, dst, sport, dport, proto))
            
    print(f"PCAP:\n{pcap_path}")
    print(f"SHA256:\n{sha256}")
    print(f"Packets:\n{len(packets)}")
    print(f"Flows:\n{len(flows)}")
    print(f"Protocols:\nTCP: {tcp_count}, UDP: {udp_count}")
    print(f"Expected test conditions:\n- Normal TCP Traffic (3 packets)\n- Normal UDP/DNS Traffic (2 packets)\n- 10-port TCP SYN Scan from 10.0.0.50 to 10.0.0.5\n- 2000-packet TCP SYN Flood from 192.168.1.50 to 192.168.1.100")

if __name__ == "__main__":
    validate("tests/fixtures/netsentinel_validation.pcap")
