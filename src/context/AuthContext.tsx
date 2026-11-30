
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import Cookies from "js-cookie";
import api from "../api/BaseUlr"
interface User {
  id: string;
  name: string;
  phone: string;
  role: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (phone: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {

  const [user, setUser] = useState<User | null>(() => {
    const savedUser = Cookies.get("user");

    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [loading] = useState(false);

  // Login
  const login = async (phone: string, password: string) => {
    // Your existing login API
    const response = await api.post("/auth/login", {
      phone,
      password,
    });

    const userData = response.data.data.user;

    Cookies.set("user", JSON.stringify(userData), {
      expires: 7,
      sameSite: "Lax",
      secure: window.location.protocol === "https:",
    });

    setUser(userData);
  };

  // Logout
 const logout = async () => {
    try {
      await api.post('/auth/logout')
    } catch (error) {
      console.error('Logout API Error:', error)
    } finally {
      Cookies.remove('user')
      Cookies.remove('token')

      localStorage.removeItem('user')
      localStorage.removeItem('token')

      setUser(null)
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
