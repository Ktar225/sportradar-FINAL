import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import axios from 'axios';
import { User } from '../types';

// Configuration Axios
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isBusinessUser: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (data: RegisterData) => Promise<void>;
}

interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  isBusinessUser?: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Vérifier l'authentification au chargement
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setIsLoading(false);
          return;
        }

        // Définir le token dans les headers Axios
        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;

        const response = await api.get('/auth/me');
        setUser(response.data);
      } catch (err) {
        console.error("Erreur vérification authentification:", err);
        localStorage.removeItem('token');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string) => {
    try {
      const response = await api.post('/auth/login', { email, password });

      // Stocker le token
      localStorage.setItem('token', response.data.token);

      // Définir le token dans les headers Axios
      api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;

      setUser(response.data.user);
    } catch (err) {
      console.error("Erreur de connexion:", err);
      throw new Error('Identifiants invalides');
    }
  };

  const register = async (data: RegisterData) => {
    try {
      const response = await api.post('/auth/register', data);

      // Stocker le token
      localStorage.setItem('token', response.data.token);

      // Définir le token dans les headers Axios
      api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;

      setUser(response.data.user);
    } catch (err) {
      console.error("Erreur d'inscription:", err);
      throw new Error("Erreur lors de l'inscription");
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isBusinessUser: !!user?.isBusinessUser,
        isLoading,
        login,
        logout,
        register
      }}
    >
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