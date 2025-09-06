import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:2202/api/UserInfo", // backend URL-i
  headers: {
    "Content-Type": "application/json",
  },
});

// Əgər token istifadə olunacaqsa, interceptor əlavə edə bilərsən
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default API;
