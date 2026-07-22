import api from "./api";

// Register
export const register = async (userData) => {
  const res = await api.post("/auth/register", userData);
  return res.data;
};

// Login
export const login = async (userData) => {
  const res = await api.post("/auth/login", userData);
  return res.data;
};


// Get Logged-in User
export const getProfile = async () => {
  const res = await api.get("/auth/me");
  return res.data;
};

// Logout
export const logout = async () => {
  const res = await api.post("/auth/logout");
  return res.data;
};