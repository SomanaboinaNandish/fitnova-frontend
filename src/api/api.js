import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// Automatically attach JWT token
api.interceptors.request.use((config) => {

  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;

/* ===========================
   Authentication APIs
=========================== */

export const loginUser = (data) =>
  api.post("/auth/login", data);

export const registerUser = (data) =>
  api.post("/auth/register", data);

/* ===========================
   Sales Analysis APIs
=========================== */

export const analyzeAudio = (formData) =>
  api.post("/api/analyze", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

export const getHistory = () =>
  api.get("/api/history");

export const getAnalysis = (id) =>
  api.get(`/api/analysis/${id}`);

export const deleteAnalysis = (id) =>
  api.delete(`/api/analysis/${id}`);
export const submitFeedback = (data) =>
  api.post("/api/feedback", data);