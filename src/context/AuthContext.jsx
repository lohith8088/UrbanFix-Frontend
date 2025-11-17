// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  // When the app loads, if a token exists, put it on axios
  useEffect(() => {
    const token = localStorage.getItem("authToken");
    if (token) {
      api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }
  }, []);

  const login = async (email, password) => {
    const res = await api.post("/api/auth/login", { email, password });

    const { user: userData, token } = res.data;

    // Save token and user
    localStorage.setItem("authToken", token);
    localStorage.setItem("user", JSON.stringify(userData));

    // Attach token to axios
    api.defaults.headers.common["Authorization"] = `Bearer ${token}`;

    setUser(userData);

    // Role-based redirect
    if (userData.role === "admin" || userData.role === "superadmin") {
      navigate("/admin");
    } else {
      navigate("/dashboard");
    }

    return userData;
  };

  const logout = () => {
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    setUser(null);
    delete api.defaults.headers.common["Authorization"];
    navigate("/login");
  };

  const updateUser = (newData) => {
    setUser(newData);
    localStorage.setItem("user", JSON.stringify(newData));
  };

  // ⬇️ THIS RETURN *IS* inside AuthProvider's function body
  return (
    <AuthContext.Provider value={{ user, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
