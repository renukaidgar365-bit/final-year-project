package com.example.packetloss.modal;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
@Table(name = "packets", indexes = {
        @Index(columnList = "sourceIp"),
        @Index(columnList = "timestamp")
})
public class PacketModal {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String sourceIp;
    private String destinationIp;
    private String protocol;
    private int packetSize;
    private String flags;
    private boolean malicious;
    private LocalDateTime timestamp;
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
	public String getDestinationIp() {
		return destinationIp;
	}
	public void setDestinationIp(String destinationIp) {
		this.destinationIp = destinationIp;
	}
	public String getProtocol() {
		return protocol;
	}
	public void setProtocol(String protocol) {
		this.protocol = protocol;
	}
	public int getPacketSize() {
		return packetSize;
	}
	public void setPacketSize(int packetSize) {
		this.packetSize = packetSize;
	}
	public String getFlags() {
		return flags;
	}
	public void setFlags(String flags) {
		this.flags = flags;
	}
	public boolean isMalicious() {
		return malicious;
	}
	public void setMalicious(boolean malicious) {
		this.malicious = malicious;
	}
	public LocalDateTime getTimestamp() {
		return timestamp;
	}
	public void setTimestamp(LocalDateTime timestamp) {
		this.timestamp = timestamp;
	}
	public PacketModal(Long id, String sourceIp, String destinationIp, String protocol, int packetSize, String flags,
			boolean malicious, LocalDateTime timestamp) {
		super();
		this.id = id;
		this.sourceIp = sourceIp;
		this.destinationIp = destinationIp;
		this.protocol = protocol;
		this.packetSize = packetSize;
		this.flags = flags;
		this.malicious = malicious;
		this.timestamp = timestamp;
	}
	public PacketModal() {
		super();
	}

  
    
}

