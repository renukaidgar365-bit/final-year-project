package com.example.packetloss.repository;

import java.time.LocalDateTime;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.packetloss.modal.PacketModal;

public interface PacketRepository extends JpaRepository<PacketModal, Long> {
    long countBySourceIpAndTimestampAfter(String sourceIp, LocalDateTime time);
}
