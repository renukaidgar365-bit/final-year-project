// frontend/src/components/Auth/AuthForm.jsx
import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const AuthForm = ({ isRegistering, onToggleRegister, onAuthSuccess }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, register, loading } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      if (isRegistering) {
        // REGISTER
        await register(username, password);
        alert('Registration successful! Please login.');
        
        // 👉 SWITCH TO LOGIN PAGE
        onToggleRegister();
        return;
      }

      // LOGIN
      await login(username, password);
      onAuthSuccess();

    } catch (err) {
      setError(err.response?.data || 'An error occurred.');
    }
  };

  return (
    <div className="auth-card glass fade-in">
      <h2>{isRegistering ? 'Create Account' : 'Welcome Back'}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="btn-primary full-width"
          disabled={loading}
        >
          {loading ? 'Loading...' : (isRegistering ? 'Sign Up' : 'Login')}
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}

      <p className="toggle-auth" onClick={onToggleRegister}>
        {isRegistering
          ? 'Already have an account? Login'
          : 'New here? Create account'}
      </p>
    </div>
  );
};

export default AuthForm;
