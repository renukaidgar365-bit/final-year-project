package com.example.packetloss.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.example.packetloss.modal.Alert;
import com.example.packetloss.modal.PacketModal;
import com.example.packetloss.repository.AlertRepository;
import com.example.packetloss.service.PacketService;

@RestController
@RequestMapping("/api/packets")
@CrossOrigin
public class PacketController {

    private final PacketService packetService;
    private final AlertRepository alertRepo;

    public PacketController(PacketService packetService,
                            AlertRepository alertRepo) {
        this.packetService = packetService;
        this.alertRepo = alertRepo;
    }

    // ------------------ Save packet manually (for testing) ------------------
    @PostMapping
    public PacketModal add(@RequestBody PacketModal packet) {
        return packetService.process(packet);
    }

    // ------------------ Get all alerts ------------------
    @GetMapping("/alerts")
    public List<Alert> alerts() {
        return alertRepo.findAllByOrderByTimestampDesc();
    }
}
