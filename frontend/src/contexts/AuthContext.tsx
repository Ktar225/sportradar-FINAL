import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import axios from 'axios';
import { User } from '../types';

// ✅ Configuration Axios
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
});

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isBusinessUser: boolean;
  isLoading: boolean;
  login: (email: string, password: string, isBusiness?: boolean) => Promise<void>;
  logout: () => void;
  register: (data: RegisterData, isBusiness?: boolean) => Promise<void>;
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

  // ✅ Vérifie l'authentification au chargement
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setIsLoading(false);
          return;
        }

        api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        const response = await api.get('/auth/me');
        setUser(response.data);
      } catch (err) {
        console.error('❌ Erreur vérification authentification:', err);
        localStorage.removeItem('token');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  // ✅ Connexion (utilisateur ou entreprise)
  const login = async (email: string, password: string, isBusiness = false) => {
    try {
      const route = '/auth/login';
      const response = await api.post(
        route,
        { email, password, isBusinessLogin: isBusiness },
        { headers: { 'Content-Type': 'application/json' } } // 👈 Forçage explicite du header
      );

      // ✅ Stocker le token
      localStorage.setItem('token', response.data.token);
      api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
      setUser(response.data.user);

      console.log('✅ Connexion réussie :', response.data.user.email);
    } catch (err: any) {
      console.error('❌ Erreur de connexion:', err.response?.data || err.message);
      throw new Error(
        err.response?.data?.msg || 'Erreur de connexion. Veuillez réessayer.'
      );
    }
  };

  // ✅ Inscription (utilisateur ou entreprise)
  const register = async (data: RegisterData, isBusiness = false) => {
    try {
      const route = '/auth/register';
      const response = await api.post(
        route,
        { ...data, isBusinessUser: isBusiness },
        { headers: { 'Content-Type': 'application/json' } }
      );

      localStorage.setItem('token', response.data.token);
      api.defaults.headers.common['Authorization'] = `Bearer ${response.data.token}`;
      setUser(response.data.user);
    } catch (err) {
      console.error("❌ Erreur d'inscription:", err);
      throw new Error("Erreur lors de l'inscription");
    }
  };

  // ✅ Déconnexion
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
        register,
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
