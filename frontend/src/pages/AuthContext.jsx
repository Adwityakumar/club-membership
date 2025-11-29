import React, { createContext, useState, useEffect } from 'react';

// Create the context object
export const AuthContext = createContext();

// Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // User info (object)
  const [token, setToken] = useState(null); // JWT or auth token (string)
  const [role, setRole] = useState(null); // User role (string)
  const [loading, setLoading] = useState(true); // Loading state for async actions

  // On mount, check if token and user are in localStorage
  useEffect(() => {
    const savedToken = localStorage.getItem('token');
    const savedUser = localStorage.getItem('user');
    const savedRole = localStorage.getItem('role');
    if (savedToken && savedUser && savedRole && savedUser !== "undefined") {
      try {
        setToken(savedToken);
        setUser(JSON.parse(savedUser));
        setRole(savedRole);
      } catch (error) {
        localStorage.removeItem('user');  // Clean up corrupted value
        localStorage.removeItem('role');  // Clean up corrupted value
        setUser(null);
        setToken(null);
        setRole(null);
      }
    }
    setLoading(false);
  }, []);

  // Login function (usually receives data from backend)
  const login = (userData, authToken ) => {
    setUser(userData);
    setToken(authToken);
    setRole(userData.role);
    localStorage.setItem('user', JSON.stringify(userData));
    localStorage.setItem('token', authToken);
    localStorage.setItem('role', userData.role);
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    setUser(null);
    setToken(null);
    setRole(null);
  };

  // Provide all values/functions to consumers
  return (
    <AuthContext.Provider value={{
      user,
      token,
      role,
      loading,
      login,
      logout,
      isAuthenticated: !!user && !!token
    }}>
      {children}
    </AuthContext.Provider>
  );
};

