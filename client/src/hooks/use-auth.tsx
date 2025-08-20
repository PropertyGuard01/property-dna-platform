import { useState, useEffect, createContext, useContext, type ReactNode } from 'react';
import { api } from '@/lib/api';

interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  userType?: string;
  accountCategory?: string;
}

interface Organization {
  id: string;
  name: string;
  slug: string;
}

interface AuthContextType {
  user: User | null;
  organization: Organization | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [organization, setOrganization] = useState<Organization | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check for existing token on mount
    const token = localStorage.getItem('auth_token');
    if (token) {
      api.setToken(token);
      // You might validate the token here by calling an API endpoint
      // For now, we'll set a basic user state with individual account as default
      setUser({ 
        id: 'current-user', 
        username: 'user', 
        email: 'user@example.com', 
        role: 'user',
        accountCategory: 'individual',
        userType: 'homeowner'
      });
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await api.post('/api/auth/login', { email, password });
      const { token, user: userData, organization: orgData } = response.data;
      
      localStorage.setItem('auth_token', token);
      api.setToken(token);
      setUser(userData);
      setOrganization(orgData);
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    api.setToken(null);
    setUser(null);
    setOrganization(null);
  };

  return (
    <AuthContext.Provider value={{ user, organization, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}