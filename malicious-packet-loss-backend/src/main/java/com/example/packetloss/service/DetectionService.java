package com.example.packetloss.service;

import java.time.LocalDateTime;

import org.springframework.stereotype.Service;

import com.example.packetloss.modal.Alert;
import com.example.packetloss.modal.PacketModal;
import com.example.packetloss.repository.AlertRepository;
import com.example.packetloss.repository.PacketRepository;

@Service
public class DetectionService {

    private static final int LIMIT = 100;

    private final PacketRepository packetRepo;
    private final AlertRepository alertRepo;

    public DetectionService(PacketRepository packetRepo, AlertRepository alertRepo) {
        this.packetRepo = packetRepo;
        this.alertRepo = alertRepo;
    }

    public boolean analyze(PacketModal packet) {
        LocalDateTime time = LocalDateTime.now().minusMinutes(1);

        long count = packetRepo.countBySourceIpAndTimestampAfter(
                packet.getSourceIp(), time);

        if (count > LIMIT) {
            Alert alert = new Alert();
            alert.setSourceIp(packet.getSourceIp());
            alert.setReason("High packet rate – possible attack");
            alert.setTimestamp(LocalDateTime.now());
            alertRepo.save(alert);
            return true;
        }
        return false;
    }
}

