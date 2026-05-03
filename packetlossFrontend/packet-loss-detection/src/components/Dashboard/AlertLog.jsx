import React from 'react';

const AlertLog = ({ alerts }) => {
  return (
    <div className="glass-card log-panel">
      <div className="log-header">
        <h3>Recent Incidents</h3>
        <span className="count-badge">{alerts.length} Total</span>
      </div>
      
      <div className="log-list">
        {alerts.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🛡️</div>
            <p>No packet loss detected in the last 24h.</p>
            <p className="sub-text">Everything is running smoothly.</p>
          </div>
        ) : (
          alerts.map((alert, index) => (
            <div key={index} className="log-item fade-in-item">
              <div className="status-stripe"></div>
              <div className="log-content">
                <div className="log-top">
                  <span className="log-category">Network Drop</span>
                  <span className="log-time">
                    {new Date(alert.timestamp).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit', 
                      second: '2-digit' 
                    })}
                  </span>
                </div>
                <p className="log-text">{alert.message}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AlertLog;