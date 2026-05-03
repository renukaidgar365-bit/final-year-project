package com.example.packetloss.service;

import java.net.InetAddress;
import java.io.IOException; 
import java.time.LocalDateTime;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import com.example.packetloss.modal.Alert;
import com.example.packetloss.modal.PacketModal;
import com.example.packetloss.repository.AlertRepository;
import com.example.packetloss.repository.PacketRepository;

@Service
public class PacketService {

    private final PacketRepository packetRepo;
    private final DetectionService detectionService;
    private final AlertRepository alertRepo;

    // Track state so we don't save 100 alerts for the same outage
    private boolean isCurrentlyDown = false;

    public PacketService(PacketRepository packetRepo,
                         DetectionService detectionService,
                         AlertRepository alertRepo) {
        this.packetRepo = packetRepo;
        this.detectionService = detectionService;
        this.alertRepo = alertRepo;
    }

    /**
     * Processes packets from the frontend simulator.
     */
    public PacketModal process(PacketModal packet) {
        packet.setTimestamp(LocalDateTime.now());
        packet.setMalicious(detectionService.analyze(packet));
        return packetRepo.save(packet);
    }

    /**
     * Checks actual Wi-Fi health every 10 seconds.
     */
    @Scheduled(fixedRate = 10000) 
    public void monitorRealWifi() {
        double latency = checkActualConnectivity();
        
        if (latency == -1.0) {
            if (!isCurrentlyDown) { // Only log the alert once when it first drops
                Alert wifiAlert = new Alert();
                
                // FIXED: Using .setReason() to match your Alert.java modal
                wifiAlert.setSourceIp("8.8.8.8 (Google DNS)");
                wifiAlert.setReason("CRITICAL: Mobile Wi-Fi disconnected or packet loss 100%");
                wifiAlert.setTimestamp(LocalDateTime.now());
                
                alertRepo.save(wifiAlert);
                isCurrentlyDown = true; 
                System.out.println("⚠️ Real-time Network Outage Detected!");
            }
        } else {
            if (isCurrentlyDown) {
                System.out.println("✅ Wi-Fi Connection Restored.");
                isCurrentlyDown = false;
            }
            System.out.println("📶 Wi-Fi Status: Stable. Latency: " + (int)latency + "ms");
        }
    }

    /**
     * Performs a real network ping to check the interface.
     */
    public double checkActualConnectivity() {
        try {
            String ipAddress = "8.8.8.8"; 
            long startTime = System.currentTimeMillis();
            
            // Note: This requires ICMP/Ping permissions on your OS
            boolean reachable = InetAddress.getByName(ipAddress).isReachable(2000); 
            
            long endTime = System.currentTimeMillis();

            if (reachable) {
                return (double) (endTime - startTime); 
            } else {
                return -1.0; 
            }
        } catch (IOException e) {
            return -1.0;
        }
    }
}