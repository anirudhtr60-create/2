import React, { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export type UserRole = "patient" | "doctor" | "admin";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
  token?: string;
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, role: UserRole) => Promise<void>;
  logout: () => void;
  setUser: (user: AuthUser | null) => void;
}

const AUTH_STORAGE_KEY = "authUser";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

type RemoteLoginResponse = {
  user: {
    id: string;
    name: string;
    email: string;
    role?: string;
  };
  token?: string;
};

async function loginWithRemoteAuth(email: string, role: UserRole): Promise<AuthUser> {
  const endpoint = import.meta.env.VITE_AUTH_URL as string | undefined;

  // If no remote auth endpoint is configured, fall back to a local demo user
  if (!endpoint) {
    const demoNames: Record<UserRole, string> = {
      patient: "John Doe",
      doctor: "Dr. Michael Chen",
      admin: "Admin User",
    };

    return {
      id: `${role}-demo`,
      email,
      name: demoNames[role],
      role,
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(email)}`,
      token: "demo-jwt-token",
    };
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ email, role }),
  });

  if (!response.ok) {
    throw new Error("Authentication failed");
  }

  const data = (await response.json()) as RemoteLoginResponse;

  const resolvedRole = (data.user.role as UserRole | undefined) ?? role;

  return {
    id: data.user.id,
    email: data.user.email,
    name: data.user.name,
    role: resolvedRole,
    avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(
      data.user.email,
    )}`,
    token: undefined,
  };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  // Initialize auth from localStorage (simulating Lovable Cloud persistence)
  useEffect(() => {
    const savedUser = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (savedUser) {
      try {
        const parsed = JSON.parse(savedUser) as AuthUser;
        setUser(parsed);
      } catch (error) {
        console.error("Failed to parse saved user:", error);
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, role: UserRole) => {
    setIsLoading(true);
    try {
      const authedUser = await loginWithRemoteAuth(email, role);
      setUser(authedUser);
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authedUser));
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    window.localStorage.removeItem(AUTH_STORAGE_KEY);
    navigate("/login");
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: user !== null,
    login,
    logout,
    setUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

