import React from 'react';

const AlertCard = ({ alert }) => {
  // Format the date safely
  const formattedDate = alert.timestamp 
    ? new Date(alert.timestamp).toLocaleString() 
    : 'Unknown Time';

  return (
    <div className="alert-card fade-in-item">
      <div className="alert-header">
        {/* Updated to use sourceIp from your Alert modal */}
        <span className="source-badge">{alert.sourceIp || 'System'}</span>
        <small className="timestamp">{formattedDate}</small>
      </div>
      
      {/* Updated to use .reason instead of .message */}
      <p className="alert-message">
        {alert.reason || "No description provided"}
      </p>
      
      {/* Optional: Add an ID badge for tracking */}
      {alert.id && <div className="alert-id">Ref: #{alert.id}</div>}
    </div>
  );
};

export default AlertCard;