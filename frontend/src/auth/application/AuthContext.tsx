import React, { createContext, useContext, useState, useEffect } from 'react';
import { AuthApiClient } from '../adapter/out/AuthApiClient';

interface AuthContextType {
  isAuthenticated: boolean;
  username: string | null;
  login: (u: string, p: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [username, setUsername] = useState<string | null>(null);

  useEffect(() => {
    // Listen for unauthorized events to clear state
    const handleUnauthorized = () => {
      setIsAuthenticated(false);
      setUsername(null);
    };
    window.addEventListener('auth:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('auth:unauthorized', handleUnauthorized);
  }, []);

  const login = async (u: string, p: string) => {
    await AuthApiClient.login(u, p);
    // If login succeeds, the token is in the HttpOnly cookie
    setIsAuthenticated(true);
    setUsername(u);
  };

  const logout = async () => {
    try {
      await AuthApiClient.logout();
    } finally {
      setIsAuthenticated(false);
      setUsername(null);
    }
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, username, login, logout }}>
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
