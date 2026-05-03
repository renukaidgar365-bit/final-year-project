import React, { useState } from 'react';
import { sendTestPacket } from '../../api/packetApi';
import { useAuth } from '../../context/AuthContext';

const PacketSimulator = () => {
  const { user } = useAuth();
  const [isSimulating, setIsSimulating] = useState(false);
  const [seq, setSeq] = useState(1);

  const startSimulation = async () => {
    setIsSimulating(true);
    let currentSeq = seq;

    const interval = setInterval(async () => {
      // Logic: 10% chance to "lose" a packet by skipping 5 numbers
      const isLossEvent = Math.random() < 0.1; 
      if (isLossEvent) {
        currentSeq += 5; 
        console.warn("⚠️ Simulating Packet Loss! Skipping to:", currentSeq);
      } else {
        currentSeq += 1;
      }

      try {
        await sendTestPacket({
          source: "Simulation-Node",
          sequenceNumber: currentSeq,
          timestamp: new Date().toISOString()
        }, user.token);
        
        setSeq(currentSeq);
      } catch (err) {
        console.error("Simulation failed:", err);
      }
    }, 2000); // Send a packet every 2 seconds

    // Stop after 30 seconds automatically
    setTimeout(() => {
      clearInterval(interval);
      setIsSimulating(false);
    }, 30000);
  };

  return (
    <div className="simulator-card">
      <h3>Network Simulator</h3>
      <p>Current Sequence: <strong>{seq}</strong></p>
      <button 
        onClick={startSimulation} 
        disabled={isSimulating}
        className={isSimulating ? "btn-active" : "btn-primary"}
      >
        {isSimulating ? "Simulating Data..." : "Start Test Stream"}
      </button>
      {isSimulating && <p className="status-text">Sending packets with random drops...</p>}
    </div>
  );
};

export default PacketSimulator;