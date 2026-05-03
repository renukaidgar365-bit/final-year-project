// frontend/src/components/Dashboard/Gauge.jsx
import React from 'react';

const Gauge = ({ lossPercentage, isCritical }) => {
  return (
    <div className="glass-card visual-panel">
      <div className={`gauge-ring ${isCritical ? 'danger' : 'safe'}`}>
        <div className="gauge-inner">
          <span className="loss-num">{lossPercentage}%</span>
          <span className="loss-label">PACKET LOSS</span>
        </div>
      </div>
      <div className="status-msg">
        {isCritical ? "⚠️ Issues Detected" : "✅ Connection Stable"}
      </div>
    </div>
  );
};

export default Gauge;