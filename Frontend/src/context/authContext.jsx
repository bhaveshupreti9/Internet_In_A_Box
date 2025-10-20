import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import api from '../services/api';

// This file should NOT import anything from 'react-router-dom'.
// Its only job is to provide data, not to control routing.

const AUTH_API_URL = 'http://localhost:5000/api/users/';
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => { try { return JSON.parse(localStorage.getItem('user')); } catch { return null; } });
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      localStorage.setItem('token', token);
    } else {
      delete api.defaults.headers.common['Authorization'];
      localStorage.removeItem('token');
    }
  }, [token]);

  // All your authentication and bookmarking functions
  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(AUTH_API_URL + 'login', { email, password }, { timeout: 10000 });
      const { user, token } = response.data;
      setUser(user); setToken(token);
      localStorage.setItem('user', JSON.stringify(user));
      setLoading(false);
      return { success: true };
    } catch (err) {
      const message = err.code === 'ECONNABORTED' ? 'The server took too long to respond.' : err.response?.data?.error || 'Login failed.';
      setError(message); setLoading(false);
      return { success: false, error: message };
    }
  };

  const register = async (userData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(AUTH_API_URL + 'register', userData, { timeout: 10000 });
      const { user, token } = response.data;
      setUser(user); setToken(token);
      localStorage.setItem('user', JSON.stringify(user));
      setLoading(false);
      return { success: true };
    } catch (err) {
      const message = err.code === 'ECONNABORTED' ? 'Server not responding. Check email service config.' : err.response?.data?.error || 'Registration failed.';
      setError(message); setLoading(false);
      return { success: false, error: message };
    }
  };
  
  const logout = () => {
    setUser(null); setToken(null);
    localStorage.removeItem('user');
  };
  
  const clearError = () => setError(null);

  const toggleSaveArticle = async (articleId) => {
    if (!user) return { success: false, error: 'You must be logged in.' };
    const isCurrentlySaved = user.savedArticles.includes(articleId);
    try {
      const response = isCurrentlySaved
        ? await api.delete(`/users/remove-article/${articleId}`)
        : await api.put(`/users/save-article/${articleId}`);
      const updatedUser = response.data.data;
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser));
      return { success: true, message: response.data.message };
    } catch (err) {
      return { success: false, error: err.response?.data?.error || 'Could not update saved articles' };
    }
  };
  
  const getSavedArticles = async () => {
      // Your logic to fetch saved articles
  };

  const value = {
    user, token, loading, error, isAuthenticated: !!user && !!token,
    login, register, logout, clearError, toggleSaveArticle, getSavedArticles,
  };

  // --- THIS IS THE FIX ---
  // The provider ONLY returns the context provider and its children.
  // It does NOT render a <Router> or <BrowserRouter>.
  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};