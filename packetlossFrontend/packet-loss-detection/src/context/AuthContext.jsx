import React, { createContext, useState, useEffect, useContext } from 'react';
import { loginUser, registerUser } from '../api/authApi';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) setUser({ token });
    setLoading(false);
  }, []);

  // ✅ LOGIN → save token
  const login = async (u, p) => {
    const data = await loginUser(u, p);
    localStorage.setItem('token', data.token);
    setUser(data);
  };

  // ✅ REGISTER → DO NOT save token
  const register = async (u, p) => {
    await registerUser(u, p);
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user?.token,
        login,
        register,
        logout,
        loading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
