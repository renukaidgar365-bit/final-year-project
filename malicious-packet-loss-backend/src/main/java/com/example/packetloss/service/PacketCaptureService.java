package com.example.packetloss.service;

import java.time.LocalDateTime;
import java.util.List;

import org.pcap4j.core.*;
import org.pcap4j.packet.*;
import org.springframework.stereotype.Service;

import com.example.packetloss.modal.PacketModal;

@Service
public class PacketCaptureService {

    private final PacketService packetService;

    public PacketCaptureService(PacketService packetService) {
        this.packetService = packetService;
        startCapture(); // start capturing as soon as service is created
    }

    public void startCapture() {
        new Thread(() -> {
            try {
                // 1. Get network interface (change "eth0" to your NIC name)
                List<PcapNetworkInterface> allDevs = Pcaps.findAllDevs();
                if (allDevs.isEmpty()) {
                    System.out.println("No network interfaces found!");
                    return;
                }
                PcapNetworkInterface nif = allDevs.get(0); // pick first NIC (or choose one)
                System.out.println("Capturing on interface: " + nif.getName());

                // 2. Open live capture
                int snapLen = 65536;
                PcapHandle handle = nif.openLive(snapLen, PcapNetworkInterface.PromiscuousMode.PROMISCUOUS, 10);

                // 3. Capture packets in a loop
                handle.loop(-1, (PacketListener) packet -> {
                    PacketModal p = new PacketModal();
                    p.setTimestamp(LocalDateTime.now());

                    // TCP
                    if (packet.contains(TcpPacket.class)) {
                        TcpPacket tcp = packet.get(TcpPacket.class);
                        IpPacket ipPacket = packet.get(IpPacket.class);

                        if (ipPacket != null) {
                            p.setSourceIp(ipPacket.getHeader().getSrcAddr().getHostAddress());
                            p.setDestinationIp(ipPacket.getHeader().getDstAddr().getHostAddress());
                        }
                        p.setProtocol("TCP");
                        p.setPacketSize(packet.length());

                        // TCP flags
                        TcpPacket.TcpHeader header = tcp.getHeader();
                        p.setFlags(buildTcpFlagsString(header));
                    }
                    // UDP
                    else if (packet.contains(UdpPacket.class)) {
                        UdpPacket udp = packet.get(UdpPacket.class);
                        IpPacket ipPacket = packet.get(IpPacket.class);

                        if (ipPacket != null) {
                            p.setSourceIp(ipPacket.getHeader().getSrcAddr().getHostAddress());
                            p.setDestinationIp(ipPacket.getHeader().getDstAddr().getHostAddress());
                        }
                        p.setProtocol("UDP");
                        p.setPacketSize(packet.length());
                        p.setFlags("-");
                    }
                    // OTHER
                    else {
                        p.setProtocol("OTHER");
                        p.setPacketSize(packet.length());
                        p.setFlags("-");
                    }

                    // Process packet (check for malicious)
                    packetService.process(p);
                });
            } catch (Exception e) {
                e.printStackTrace();
            }
        }).start();
    }

    // Helper method to convert TCP flags to string
    private String buildTcpFlagsString(TcpPacket.TcpHeader header) {
        StringBuilder flags = new StringBuilder();
        if (header.getSyn()) flags.append("SYN ");
        if (header.getAck()) flags.append("ACK ");
        if (header.getFin()) flags.append("FIN ");
        if (header.getRst()) flags.append("RST ");
        if (header.getPsh()) flags.append("PSH ");
        if (header.getUrg()) flags.append("URG ");
        return flags.toString().trim();
    }
}
