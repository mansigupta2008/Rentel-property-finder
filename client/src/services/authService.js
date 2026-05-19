import API from "./api";

export const login = async (data) => {
  try {
    const res = await API.post("/auth/login", data);
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Login failed" };
  }
};

export const register = async (data) => {
  try {
    const res = await API.post("/auth/register", data);
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Register failed" };
  }
};

export const getProfile = async () => {
  try {
    const res = await API.get("/auth/me");
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Failed to load profile" };
  }
};

export const logout = async () => {
  try {
    const res = await API.post("/auth/logout");
    return res.data;
  } catch (err) {
    throw err.response?.data || { message: "Logout failed" };
  }
};