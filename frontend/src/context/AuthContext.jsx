import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("clinic_token");
    if (!token) { setLoading(false); return; }
    api("/auth/me")
      .then((data) => setUser(data.user))
      .catch(() => { localStorage.removeItem("clinic_token"); setUser(null); })
      .finally(() => setLoading(false));
  }, []);

  async function login(email, password) {
    const data = await api("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) });
    localStorage.setItem("clinic_token", data.token);
    setUser(data.user);
    return data;
  }

  async function register(payload) {
    return api("/auth/register", { method: "POST", body: JSON.stringify(payload) });
  }

  async function changePassword(currentPassword, newPassword) {
    const data = await api("/auth/change-password", {
      method: "POST", body: JSON.stringify({ currentPassword, newPassword })
    });
    setUser(data.user);
    return data;
  }

  function logout() {
    localStorage.removeItem("clinic_token");
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, loading, login, register, changePassword, logout }}>
    {children}
  </AuthContext.Provider>;
}
export function useAuth() { return useContext(AuthContext); }
