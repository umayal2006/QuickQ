import * as React from "react";
import { api, getToken, setToken, type User } from "@/lib/api";

interface AuthContextType {
  user: User | null;
  token: string | null;
  setSession: (token: string, user: User) => void;
  logout: () => void;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<User | null>(null);
  const [token, setTokenState] = React.useState<string | null>(getToken());

  React.useEffect(() => {
    if (!token) {
      return;
    }
    api
      .me()
      .then(setUser)
      .catch(() => {
        setToken(null);
        setTokenState(null);
        setUser(null);
      });
  }, [token]);

  const setSession = (nextToken: string, nextUser: User) => {
    setToken(nextToken);
    setTokenState(nextToken);
    setUser(nextUser);
  };

  const logout = () => {
    setToken(null);
    setTokenState(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, setSession, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

export function homePathForRole(role: string) {
  if (role === "admin") return "/admin";
  if (role === "merchant") return "/merchant";
  if (role === "customer") return "/customer";
  return "/";
}
