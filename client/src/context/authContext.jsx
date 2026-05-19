import { createContext, useContext, useEffect, useState } from "react";
import * as authService from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authLoading, setAuthLoading] = useState(false);
  const [error, setError] = useState(null);

  // LOAD USER
  useEffect(() => {
    const loadUser = async () => {
      try {
        const data = await authService.getProfile();
        setUser(data);
      } catch {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  // LOGIN
  const login = async (data) => {
    try {
      setAuthLoading(true);
      setError(null);

      await authService.login(data);

      const profile = await authService.getProfile();
      setUser(profile);

    } catch (err) {
      const msg = err?.response?.data?.message || "Login failed";
      setError(msg);
      throw err;
    } finally {
      setAuthLoading(false);
    }
  };

  // LOGOUT
  const logout = async () => {
    try {
      await authService.logout();
      setUser(null);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        loading,
        authLoading,
        error,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);