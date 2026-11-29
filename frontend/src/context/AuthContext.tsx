import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { AuthContextType, User } from "../types/auth.types";
import { getCurrentUser } from "../api/auth.api";

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const getStoredUser = (): User | null => {
    const fetchedUser = localStorage.getItem("user");
    if (!fetchedUser) return null;

    return JSON.parse(fetchedUser);
  };

  const [user, setUser] = useState<User | null>(getStoredUser);
  const [loading, setLoading] = useState<boolean>(true);

  const login = (userData: User) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  useEffect(() => {
    const checkUser = async () => {
      try {
        const response = await getCurrentUser();
        login(response.data);
      } catch {
        logout();
      } finally {
        setLoading(false);
      }
    };
    checkUser();
  }, []);

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error(`useAuth must be inside Auth Provider`);
  }
  return context;
};
