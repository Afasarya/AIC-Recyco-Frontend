'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';

interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  profileImage?: string;
  provider: string;
  points: number;
  level: number;
  streakDays: number;
  lastLogin?: string;
  createdAt: string;
  updatedAt?: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  googleLogin: (credential: string) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => Promise<void>;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    
    const initAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (token) {
          console.log('Initializing auth with existing token');
          const response = await api.get('/auth/profile');
          console.log('Profile response:', response.data);
          setUser(response.data.data?.user || response.data.user);
        }
      } catch (error) {
        console.error('Auth initialization failed:', error);
        localStorage.removeItem('token');
        localStorage.removeItem('refreshToken');
      } finally {
        setLoading(false);
      }
    };

    initAuth();
  }, [mounted]);

  const login = async (email: string, password: string) => {
    try {
      console.log('Attempting login with:', { email });
      const response = await api.post('/auth/login', { email, password });
      console.log('Login response:', response.data);
      
      // Handle different response formats
      const data = response.data.data || response.data;
      const { user, tokens, token, refreshToken } = data;
      
      // Store tokens
      const accessToken = tokens?.accessToken || token;
      const refreshTokenValue = tokens?.refreshToken || refreshToken;
      
      if (!accessToken) {
        throw new Error('No access token received from server');
      }
      
      localStorage.setItem('token', accessToken);
      if (refreshTokenValue) {
        localStorage.setItem('refreshToken', refreshTokenValue);
      }
      
      setUser(user);
      console.log('Login successful, user set:', user);
    } catch (error: any) {
      console.error('Login error:', error);
      throw new Error(error.response?.data?.message || 'Login failed');
    }
  };

  const register = async (data: RegisterData) => {
    try {
      console.log('Attempting registration with:', { ...data, password: '[HIDDEN]' });
      const response = await api.post('/auth/register', data);
      console.log('Register response:', response.data);
      
      // Handle different response formats
      const responseData = response.data.data || response.data;
      const { user, tokens, token, refreshToken } = responseData;
      
      // Store tokens
      const accessToken = tokens?.accessToken || token;
      const refreshTokenValue = tokens?.refreshToken || refreshToken;
      
      if (!accessToken) {
        throw new Error('No access token received from server');
      }
      
      localStorage.setItem('token', accessToken);
      if (refreshTokenValue) {
        localStorage.setItem('refreshToken', refreshTokenValue);
      }
      
      setUser(user);
      console.log('Registration successful, user set:', user);
    } catch (error: any) {
      console.error('Registration error:', error);
      throw new Error(error.response?.data?.message || 'Registration failed');
    }
  };

  const googleLogin = async (credential: string) => {
    try {
      console.log('=== Google Login Debug ===');
      console.log('Credential received:', credential ? 'Present' : 'Missing');
      console.log('Sending Google auth request...');
      
      const response = await api.post('/auth/google', { token: credential });
      console.log('Google auth response:', response.data);
      
      // Handle different response formats from backend
      const responseData = response.data.data || response.data;
      console.log('Parsed response data:', responseData);
      
      const { user, tokens } = responseData;
      console.log('User data:', user);
      console.log('Tokens data:', tokens);
      
      if (!user) {
        console.error('No user data in response');
        throw new Error('No user data received from server');
      }
      
      if (!tokens?.accessToken) {
        console.error('No access token in response');
        throw new Error('No access token received from server');
      }
      
      // Store tokens
      localStorage.setItem('token', tokens.accessToken);
      if (tokens.refreshToken) {
        localStorage.setItem('refreshToken', tokens.refreshToken);
      }
      
      setUser(user);
      console.log('Google login successful, user set:', user);
      console.log('=== End Google Login Debug ===');
    } catch (error: any) {
      console.error('=== Google Login Error ===');
      console.error('Error details:', error);
      console.error('Response data:', error.response?.data);
      console.error('Status:', error.response?.status);
      console.error('=== End Google Login Error ===');
      
      const errorMessage = error.response?.data?.message || error.message || 'Google login failed';
      throw new Error(errorMessage);
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    setUser(null);
  };

  const updateUser = async (data: Partial<User>) => {
    try {
      const response = await api.put('/auth/profile', data);
      const updatedUser = response.data.data?.user || response.data.user;
      setUser(updatedUser);
    } catch (error: any) {
      throw new Error(error.response?.data?.message || 'Profile update failed');
    }
  };

  // Prevent rendering until mounted to avoid hydration mismatch
  if (!mounted) {
    return (
      <AuthContext.Provider value={{
        user: null,
        loading: true,
        login,
        register,
        googleLogin,
        logout,
        updateUser,
      }}>
        {children}
      </AuthContext.Provider>
    );
  }

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      login,
      register,
      googleLogin,
      logout,
      updateUser,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}