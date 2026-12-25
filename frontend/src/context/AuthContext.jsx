import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { api, tokenStore } from "../services/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // True while we check a saved login token with the server
  const [loading, setLoading] = useState(() => !!tokenStore.get());

  // Set when the server could not be reached while checking a saved login
  const [bootError, setBootError] = useState("");

  // After a refresh: ask the server who the saved token belongs to
  const checkSession = useCallback(async () => {
    if (!tokenStore.get()) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setBootError("");
    try {
      const data = await api.get("/api/auth/me");
      setUser(data.user);
    } catch (err) {
      if (err.status === 401) tokenStore.clear(); // the saved login is no longer valid
      else setBootError(err.message); // server down: do not pretend the user logged out
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkSession();
  }, [checkSession]);

  const login = useCallback(async (email, password, remember) => {
    try {
      const data = await api.post("/api/auth/login", { email, password });
      tokenStore.set(data.token, remember);
      setUser(data.user);
      return { ok: true };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }, []);

  const logout = useCallback(() => {
    tokenStore.clear();
    setUser(null);
  }, []);

  // The server says the token is no longer good
  useEffect(() => {
    window.addEventListener("nexus:unauthorized", logout);
    return () => window.removeEventListener("nexus:unauthorized", logout);
  }, [logout]);

  const value = useMemo(
    () => ({ user, loading, bootError, retrySession: checkSession, login, logout, updateUser: setUser }),
    [user, loading, bootError, checkSession, login, logout]
  );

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
