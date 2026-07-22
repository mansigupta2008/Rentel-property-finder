import { createContext, useContext, useEffect, useState } from "react";
import api from "../services/api";
 
const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load Logged-in User
  const loadUser = async () => {
    try {
      const { data } = await api.get("/auth/me");
      setUser(data.user);
    } catch (error) {
      setUser(null);

      if (!error.response) {
        console.error("Backend server is not running.");
      }
    } finally {
      setLoading(false);
    }
  };

  // Login
  const login = async (email, password) => {
    const { data } = await api.post("/auth/login", {
      email,
      password,
    });

    setUser(data.user);

    return data;
  };

  // Register
  const register = async (name, email, password) => {
    const { data } = await api.post("/auth/register", {
      name,
      email,
      password,
    });

    setUser(data.user);

    return data;
  };

  // Logout
  const logout = async () => {
    try {
      await api.post("/auth/logout");

      setUser(null);

      localStorage.removeItem("token");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        loadUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};