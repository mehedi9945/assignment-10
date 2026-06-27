import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Configure axios defaults
  axios.defaults.withCredentials = true;
  axios.defaults.baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('ironpulse_token');
      if (token) {
        axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      }
      const res = await axios.get('/api/auth/me');
      setUser(res.data.user);
    } catch (error) {
      setUser(null);
      localStorage.removeItem('ironpulse_token');
      delete axios.defaults.headers.common['Authorization'];
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = async (email, password) => {
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      setUser(res.data.user);
      if (res.data.token) {
        localStorage.setItem('ironpulse_token', res.data.token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
      }
      toast.success(`Welcome back, ${res.data.user.name}!`);
      return res.data;
    } catch (error) {
      const msg = error.response?.data?.message || 'Login failed';
      toast.error(msg);
      throw error;
    }
  };

  const googleLogin = async (googleData = {}) => {
    try {
      const res = await axios.post('/api/auth/google-login', googleData);
      setUser(res.data.user);
      if (res.data.token) {
        localStorage.setItem('ironpulse_token', res.data.token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
      }
      toast.success(`Logged in with Google as ${res.data.user.name}!`);
      return res.data;
    } catch (error) {
      const msg = error.response?.data?.message || 'Google login failed';
      toast.error(msg);
      throw error;
    }
  };

  const register = async (name, email, password, image) => {
    try {
      const res = await axios.post('/api/auth/register', { name, email, password, image });
      setUser(res.data.user);
      if (res.data.token) {
        localStorage.setItem('ironpulse_token', res.data.token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
      }
      toast.success('Registration successful!');
      return res.data;
    } catch (error) {
      const msg = error.response?.data?.message || 'Registration failed';
      toast.error(msg);
      throw error;
    }
  };

  const logout = async () => {
    try {
      await axios.post('/api/auth/logout');
    } catch (err) {
      console.error(err);
    } finally {
      setUser(null);
      localStorage.removeItem('ironpulse_token');
      delete axios.defaults.headers.common['Authorization'];
      toast.success('Logged out successfully');
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, googleLogin, register, logout, refetchUser: checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
