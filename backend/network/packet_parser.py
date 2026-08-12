import logging
from scapy.all import PcapReader, IP, TCP, UDP, ICMP, ARP, DNS
from scapy.error import Scapy_Exception

from backend.schemas.network import PacketDict

logger = logging.getLogger(__name__)

def get_tcp_flags(tcp_layer) -> str:
    """Extract TCP flags as a string."""
    try:
        return str(tcp_layer.flags)
    except Exception:
        return ""

def parse_packet(packet) -> PacketDict:
    """
    Parses a single scapy packet into a PacketDict.
    Safely handles malformed packets and extracts relevant fields.
    """
    try:
        timestamp = float(packet.time)
        packet_length = len(packet)
        
        source_ip = None
        destination_ip = None
        source_port = None
        destination_port = None
        protocol = "OTHER"
        tcp_flags = ""
        
        if packet.haslayer(IP):
            source_ip = packet[IP].src
            destination_ip = packet[IP].dst
            
            if packet.haslayer(TCP):
                protocol = "TCP"
                source_port = packet[TCP].sport
                destination_port = packet[TCP].dport
                tcp_flags = get_tcp_flags(packet[TCP])
            elif packet.haslayer(UDP):
                source_port = packet[UDP].sport
                destination_port = packet[UDP].dport
                if packet.haslayer(DNS):
                    protocol = "DNS"
                else:
                    protocol = "UDP"
            elif packet.haslayer(ICMP):
                protocol = "ICMP"
        elif packet.haslayer(ARP):
            protocol = "ARP"
            # ARP uses psrc and pdst for IP addresses
            source_ip = packet[ARP].psrc
            destination_ip = packet[ARP].pdst
            
        return PacketDict(
            timestamp=timestamp,
            source_ip=source_ip,
            destination_ip=destination_ip,
            source_port=source_port,
            destination_port=destination_port,
            protocol=protocol,
            packet_length=packet_length,
            tcp_flags=tcp_flags
        )
    except Exception as e:
        logger.debug(f"Malformed packet skipped: {e}")
        return PacketDict(
            timestamp=float(packet.time) if hasattr(packet, 'time') else 0.0,
            source_ip=None,
            destination_ip=None,
            source_port=None,
            destination_port=None,
            protocol="OTHER",
            packet_length=len(packet) if hasattr(packet, '__len__') else 0,
            tcp_flags=""
        )

def read_pcap(file_path: str):
    """
    Generator that yields parsed packets from a PCAP file.
    """
    logger.info(f"PCAP loading started: {file_path}")
    count = 0
    try:
        with PcapReader(file_path) as pcap_reader:
            for packet in pcap_reader:
                parsed = parse_packet(packet)
                if parsed.protocol != "OTHER" or parsed.source_ip is not None:
                    # Yield useful packets or at least packets with length
                    count += 1
                    yield parsed
                else:
                    count += 1
                    yield parsed
    except FileNotFoundError:
        logger.error(f"File not found: {file_path}")
        raise
    except Scapy_Exception as e:
        logger.error(f"Invalid PCAP file {file_path}: {e}")
        raise ValueError(f"Invalid PCAP file: {e}")
    except Exception as e:
        logger.error(f"Error reading PCAP {file_path}: {e}")
        raise
    finally:
        logger.info(f"PCAP loading completed: {file_path}. Packets processed: {count}")
