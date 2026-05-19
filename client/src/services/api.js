import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  withCredentials: true,
});


API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


API.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message || "Something went wrong";


    if (error.response?.status === 401) {
      console.warn("Unauthorized - logging out");


    }

    return Promise.reject({
      message,
      status: error.response?.status,
      data: error.response?.data,
    });

  }
);

export default API;