import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem("isAdmin") === "true");

  function login(username, password) {
    if (username !== "admin" || password !== "coffee123") return false; // demo only
    localStorage.setItem("isAdmin", "true");
    setIsAdmin(true);
    return true;
  }
  function logout() {
    localStorage.removeItem("isAdmin");
    setIsAdmin(false);
  }

  return <AuthContext.Provider value={{ isAdmin, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);