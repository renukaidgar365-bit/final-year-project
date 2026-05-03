import React, { useState, useEffect } from 'react';
import './App.css';
import { useAuth } from './context/AuthContext';
import Navbar from './components/Common/Navbar';
import LandingPage from './views/LandingPage';
import AuthPage from './views/AuthPage';
import DashboardPage from './views/DashboardPage';

const AppContent = () => {
  const { isAuthenticated, loading: authLoading } = useAuth();
  // Manage which 'page' is visible
  const [currentView, setCurrentView] = useState('landing');

  /**
   * REACTION LOGIC: 
   * This effect watches the 'isAuthenticated' state.
   * As soon as login() or register() finishes in the context,
   * this will automatically flip the view to the dashboard.
   */
  useEffect(() => {
    if (!authLoading) {
      if (isAuthenticated) {
        setCurrentView('dashboard');
      } else if (currentView === 'dashboard') {
        // If user logs out while on dashboard, kick them to landing
        setCurrentView('landing');
      }
    }
  }, [isAuthenticated, authLoading]);

  // Manual navigation from Navbar
  const handleViewChange = (view) => {
    // Basic Route Guarding
    if (view === 'dashboard' && !isAuthenticated) {
      setCurrentView('auth');
    } else {
      setCurrentView(view);
    }
  };

  return (
    <div className="app-container">
      {/* The Navbar needs to be able to trigger view changes */}
      <Navbar onViewChange={handleViewChange} />

      <main className="main-content">
        {authLoading ? (
          <div className="loader-container">
            <div className="loader"></div>
            <p>Securing Connection...</p>
          </div>
        ) : (
          <>
            {/* Conditional Rendering based on state */}
            {currentView === 'landing' && (
              <LandingPage onGetStarted={() => setCurrentView('auth')} />
            )}

            {currentView === 'auth' && (
              <AuthPage /> 
            )}

            {currentView === 'dashboard' && isAuthenticated ? (
              <DashboardPage />
            ) : currentView === 'dashboard' && (
              <div className="unauthorized">
                <h2>Access Denied</h2>
                <p>Please log in to view network metrics.</p>
                <button onClick={() => setCurrentView('auth')}>Go to Login</button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

/**
 * We keep the Provider at the top level so AppContent 
 * can safely use the useAuth() hook.
 */
function App() {
  return (
    <AppContent />
  );
}

export default App;