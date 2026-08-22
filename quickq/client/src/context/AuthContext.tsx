import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import type { UserRole } from "../lib/types";

interface AuthUser {
  id: string;
  name: string;
  role: UserRole;
}

interface AuthContextValue {
  user: AuthUser | null;
  login: (token: string, user: AuthUser) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<AuthUser | null>(() => {
    const raw = localStorage.getItem("quickq_user");
    return raw ? JSON.parse(raw) : null;
  });

  const login = (token: string, u: AuthUser) => {
    localStorage.setItem("quickq_token", token);
    localStorage.setItem("quickq_user", JSON.stringify(u));
    setUser(u);
  };

  const logout = () => {
    localStorage.removeItem("quickq_token");
    localStorage.removeItem("quickq_user");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};
