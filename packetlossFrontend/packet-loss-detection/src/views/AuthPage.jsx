// frontend/src/views/AuthPage.jsx
import React, { useState } from 'react';
import AuthForm from '../components/Auth/AuthForm';

const AuthPage = ({ onAuthSuccess }) => {
  const [isRegistering, setIsRegistering] = useState(false);

  const handleToggleRegister = () => {
    setIsRegistering((prev) => !prev);
  };

  return (
    <section className="auth-section fade-in">
      <AuthForm
        isRegistering={isRegistering}
        onToggleRegister={handleToggleRegister}
        onAuthSuccess={onAuthSuccess}
      />
    </section>
  );
};

export default AuthPage;