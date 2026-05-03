// frontend/src/views/LandingPage.jsx
import React from 'react';

const LandingPage = ({ onGetStarted }) => {
  return (
    <section className="hero-section fade-in">
      <h1>Network Stability <br/> <span className="text-gradient">Redefined.</span></h1>
      <p>Real-time packet loss detection with instant backend synchronization.</p>
      <div className="hero-btns">
        <button className="btn-primary" onClick={onGetStarted}>
          Start Monitoring
        </button>
      </div>
      <div className="preview-grid">
        <div className="preview-card"><h3>0ms</h3><p>Latency</p></div>
        <div className="preview-card"><h3>100%</h3><p>Uptime</p></div>
        <div className="preview-card"><h3>Live</h3><p>Alerts</p></div>
      </div>
    </section>
  );
};

export default LandingPage;