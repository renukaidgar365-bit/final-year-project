package com.example.packetloss.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.packetloss.modal.Alert;

public interface AlertRepository extends JpaRepository<Alert, Long> {
    List<Alert> findAllByOrderByTimestampDesc();
}
