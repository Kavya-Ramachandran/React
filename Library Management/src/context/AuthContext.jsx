import React, { createContext, useState, useEffect } from "react";
import { loginUser } from "../features/auth/authService";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token") || null);

  const login = async (name, password) => {
    const res = await loginUser(name, password);
    if (res.token) {
      setToken(res.token);
      localStorage.setItem("token", res.token);
      setUser({ name });
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("token");
  };

  useEffect(() => {
    if (token) setUser({ name: "User" });
  }, [token]);

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
