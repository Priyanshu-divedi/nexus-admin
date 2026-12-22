import { createContext, useCallback, useContext, useMemo, useState } from "react";

/*
  DEMO LOGIN: the email and password below are checked in the browser only.
  This is not secure. Replace login() with a call to your backend when you have one.
*/
const DEMO_USER = {
  name: "Admin User",
  email: "admin@nexus.com",
  role: "Administrator",
};
const DEMO_PASSWORD = "admin123";
const KEY = "nexus_auth";

const AuthContext = createContext(null);

const readSaved = () => {
  try {
    const raw = localStorage.getItem(KEY) || sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(readSaved);

  const login = useCallback((email, password, remember) => {
    if (email.trim().toLowerCase() !== DEMO_USER.email || password !== DEMO_PASSWORD) {
      return { ok: false, error: "The email or password is incorrect." };
    }
    try {
      // "Remember me" keeps you signed in after closing the browser
      (remember ? localStorage : sessionStorage).setItem(KEY, JSON.stringify(DEMO_USER));
    } catch {
      /* storage blocked: you stay signed in until you refresh */
    }
    setUser(DEMO_USER);
    return { ok: true };
  }, []);

  const logout = useCallback(() => {
    try {
      localStorage.removeItem(KEY);
      sessionStorage.removeItem(KEY);
    } catch {
      /* ignore */
    }
    setUser(null);
  }, []);

  const value = useMemo(() => ({ user, login, logout }), [user, login, logout]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
};

export const initialsOf = (name = "") =>
  name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();