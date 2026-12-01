import React, { createContext, useContext, useState, useEffect } from "react";
import { apiFetchJson } from "../lib/api";

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState("login");

  const checkAuth = async () => {
    try {
      const { ok, data } = await apiFetchJson("/api/auth/me", { credentials: "include" });
      if (ok && data?.success && data.user) {
        setUser(data.user);
      } else {
        setUser(null);
      }
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const openLoginModal = () => {
    setAuthModalMode("login");
    setIsAuthModalOpen(true);
  };

  const openRegisterModal = () => {
    setAuthModalMode("register");
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  const login = async (email, password) => {
    try {
      const { ok, data, error } = await apiFetchJson("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      if (ok && data?.success && data.user) {
        setUser(data.user);
        setTimeout(() => closeAuthModal(), 500);
        return { success: true };
      }
      return {
        success: false,
        error: data?.error || error || "Login failed",
        notRegistered: Boolean(data?.notRegistered),
      };
    } catch {
      return { success: false, error: "Network error during login" };
    }
  };

  const register = async (name, email, password) => {
    try {
      const { ok, data, error } = await apiFetchJson("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name, email, password }),
      });
      if (ok && data?.success && data.user) {
        setUser(data.user);
        setTimeout(() => closeAuthModal(), 500);
        return { success: true };
      }
      return { success: false, error: data?.error || error || "Registration failed" };
    } catch {
      return { success: false, error: "Network error during registration" };
    }
  };

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
      setUser(null);
    } catch {
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthModalOpen,
        authModalMode,
        openLoginModal,
        openRegisterModal,
        closeAuthModal,
        setAuthModalMode,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
