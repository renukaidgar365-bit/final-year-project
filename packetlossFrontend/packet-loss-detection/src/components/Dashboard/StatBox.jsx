import React from 'react';

const StatBox = ({ label, value }) => (
  <div className="stat-box">
    <div className="stat-value">{value}</div>
    <div className="stat-label">{label}</div>
  </div>
);

export default StatBox;
