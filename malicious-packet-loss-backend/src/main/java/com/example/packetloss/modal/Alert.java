package com.example.packetloss.modal;

import java.time.LocalDateTime;
import jakarta.persistence.*;

@Entity
@Table(name = "alerts")
public class Alert {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String sourceIp;
    private String reason; // Your service was looking for 'message', but you named it 'reason'
    private LocalDateTime timestamp;

    // --- Constructors ---
    
    public Alert() {
        super();
    }

    // Constructor without ID (let MySQL handle the ID)
    public Alert(String sourceIp, String reason, LocalDateTime timestamp) {
        this.sourceIp = sourceIp;
        this.reason = reason;
        this.timestamp = timestamp;
    }

    // --- Getters and Setters ---

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSourceIp() {
        return sourceIp;
    }

    public void setSourceIp(String sourceIp) {
        this.sourceIp = sourceIp;
    }

    public String getReason() {
        return reason;
    }

    // This is the method your PacketService must call
    public void setReason(String reason) { 
        this.reason = reason;
    }

    public LocalDateTime getTimestamp() {
        return timestamp;
    }

    public void setTimestamp(LocalDateTime timestamp) {
        this.timestamp = timestamp;
    }
}