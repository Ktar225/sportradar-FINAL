import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import axios from "axios";
import { User } from "../types";

// ✅ Configuration Axios
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

type Role = "user" | "coach" | "business" | "admin";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isBusinessUser: boolean;
  isLoading: boolean;

  // ✅ on retourne le user pour pouvoir rediriger selon role
  login: (email: string, password: string, isBusiness?: boolean) => Promise<User>;
  logout: () => void;

  // ✅ on retourne aussi le user après register
  register: (data: RegisterData, isBusiness?: boolean) => Promise<User>;
}

interface RegisterData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;

  // ✅ IMPORTANT : role envoyé au backend (coach / user / business)
  role?: Role;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // ✅ Vérifie l'authentification au chargement
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem("token");
        if (!token) {
          setIsLoading(false);
          return;
        }

        api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        const response = await api.get("/auth/me");
        setUser(response.data);
      } catch (err) {
        console.error("❌ Erreur vérification authentification:", err);
        localStorage.removeItem("token");
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  // ✅ Connexion (utilisateur / coach / entreprise / admin)
  const login = async (email: string, password: string, isBusiness = false) => {
    try {
      const response = await api.post(
        "/auth/login",
        { email, password, isBusinessLogin: isBusiness },
        { headers: { "Content-Type": "application/json" } }
      );

      localStorage.setItem("token", response.data.token);
      api.defaults.headers.common["Authorization"] = `Bearer ${response.data.token}`;

      setUser(response.data.user);

      console.log("✅ Connexion réussie :", response.data.user.email);

      // ✅ on renvoie le user pour décider où rediriger
      return response.data.user as User;
    } catch (err: any) {
      console.error("❌ Erreur de connexion:", err.response?.data || err.message);
      throw new Error(err.response?.data?.msg || "Erreur de connexion. Veuillez réessayer.");
    }
  };

  // ✅ Inscription (user / coach / business)
  const register = async (data: RegisterData, isBusiness = false) => {
    try {
      // ✅ Si entreprise : role business (sécurité)
      const payload = {
        ...data,
        isBusinessUser: isBusiness,
        role: isBusiness ? "business" : (data.role || "user"),
      };

      const response = await api.post("/auth/register", payload, {
        headers: { "Content-Type": "application/json" },
      });

      localStorage.setItem("token", response.data.token);
      api.defaults.headers.common["Authorization"] = `Bearer ${response.data.token}`;

      setUser(response.data.user);

      return response.data.user as User;
    } catch (err: any) {
      console.error("❌ Erreur d'inscription:", err.response?.data || err.message);
      throw new Error(err.response?.data?.msg || "Erreur lors de l'inscription");
    }
  };

  // ✅ Déconnexion
  const logout = () => {
    localStorage.removeItem("token");
    delete api.defaults.headers.common["Authorization"];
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
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}