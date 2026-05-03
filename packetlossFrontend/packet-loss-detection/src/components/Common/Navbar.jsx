// frontend/src/components/Common/Navbar.jsx
import React from 'react';
import { useAuth } from '../../context/AuthContext';

const Navbar = ({ onViewChange }) => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => onViewChange('landing')}>
        NET<span>PULSE</span>
      </div>
      <div className="nav-links">
        {isAuthenticated ? (
          <button className="btn-logout" onClick={logout}>Logout</button>
        ) : (
          <button className="btn-outline" onClick={() => onViewChange('auth')}>
            Login
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;