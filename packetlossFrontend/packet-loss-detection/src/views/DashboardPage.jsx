import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { fetchAlerts, sendTestPacket } from '../api/packetApi';
import Gauge from '../components/Dashboard/Gauge';
import AlertLog from '../components/Dashboard/AlertLog';
import PacketSimulator from '../components/Dashboard/PacketStimulator';

const DashboardPage = () => {
  const { user } = useAuth();
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [simLoading, setSimLoading] = useState(false);
  const [simMessage, setSimMessage] = useState(null);
  
  // --- NEW STATE: Last Update Tracker ---
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const getAlerts = async () => {
    if (!user?.token) return;

    try {
      // Don't show full-page loading after initial load for smoother polling
      if (alerts.length === 0) setLoading(true); 
      
      const data = await fetchAlerts(user.token);
      setAlerts(data);
      setLastUpdated(new Date()); // Update the clock
      setError(null);
    } catch (err) {
      console.error('Error fetching alerts:', err);
      setError(err.message || 'Failed to load alerts.');
      setAlerts([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getAlerts();
    const intervalId = setInterval(getAlerts, 5000);
    return () => clearInterval(intervalId);
  }, [user]);

  const simulateLoss = async () => {
    if (!user?.token) {
      setSimMessage('Not authenticated. Please log in.');
      return;
    }

    setSimLoading(true);
    setSimMessage(null);

    try {
      await sendTestPacket({ sequenceNumber: 1, source: 'WiFi-Node' }, user.token);
      await new Promise((r) => setTimeout(r, 300));
      await sendTestPacket({ sequenceNumber: 3, source: 'WiFi-Node' }, user.token);

      setSimMessage('Simulation sent — the backend should create an alert shortly.');
      await getAlerts();
    } catch (err) {
      console.error('Simulation failed:', err);
      setSimMessage(err.message || 'Simulation failed');
    } finally {
      setSimLoading(false);
      setTimeout(() => setSimMessage(null), 6000);
    }
  };

  const lossPercentage = alerts.length > 0 ? (alerts.length * 0.4).toFixed(2) : '0.00';
  const isCritical = alerts.length > 5;

  if (loading && alerts.length === 0) return <div className="loading-container"><p className="loading-message">Initializing secure dashboard...</p></div>;
  if (error) return <div className="error-container"><p className="error-message">{error}</p><button onClick={getAlerts}>Retry Connection</button></div>;

  return (
    <section className="dashboard-section fade-in">
      {/* --- ADDED: Top Quick-Stats Bar --- */}
      <div className="stats-summary-bar">
        <div className="summary-item">
          <span className="label">Status:</span>
          <span className={`value ${isCritical ? 'text-danger' : 'text-success'}`}>
            {isCritical ? '⚠️ UNSTABLE' : '✅ HEALTHY'}
          </span>
        </div>
        <div className="summary-item">
          <span className="label">Total Alerts:</span>
          <span className="value">{alerts.length}</span>
        </div>
        <div className="summary-item">
          <span className="label">Last Sync:</span>
          <span className="value">{lastUpdated.toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="dashboard-header">
        <div className="title-group">
          <h2>Network Analytics</h2>
          <p className="subtitle">Real-time packet loss monitoring via {user?.role || 'User'} access</p>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <span className="live-tag">● LIVE FEED</span>
          <button
            className="btn-outline"
            onClick={simulateLoss}
            disabled={simLoading}
            title="Simulate a missing packet (sends seq 1 and 3)">
            {simLoading ? 'Simulating...' : 'Simulate Loss'}
          </button>
        </div>
      </div>

      {simMessage && (
        <div className="simulation-toast">
           <p className="status-msg">{simMessage}</p>
        </div>
      )}

      <div className="dashboard-layout" style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: 24, marginTop: 24 }}>
        <aside className="sidebar">
          {/* Re-using your existing PacketSimulator */}
          <PacketSimulator />
          
          {/* --- ADDED: Connection Info Box --- */}
          <div className="info-card mt-4">
            <h4>System Info</h4>
            <ul className="info-list">
              <li><strong>Node:</strong> Localhost:8080</li>
              <li><strong>Protocol:</strong> TCP/IP (Simulated)</li>
              <li><strong>Secure:</strong> JWT Enabled</li>
            </ul>
          </div>
        </aside>

        <main className="main-stats">
          <div className="dashboard-grid">
            {/* The Gauge shows the calculated loss percentage */}
            <div className="gauge-container">
               <Gauge lossPercentage={lossPercentage} isCritical={isCritical} />
               <p className="gauge-label">Calculated Network Loss</p>
            </div>
            
            {/* The AlertLog shows the database records */}
            <AlertLog alerts={alerts} />
          </div>
        </main>
      </div>
    </section>
  );
};

export default DashboardPage;