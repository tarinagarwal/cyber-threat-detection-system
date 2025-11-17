import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("auth-storage");
  if (token) {
    const parsed = JSON.parse(token);
    if (parsed.state?.token) {
      config.headers.Authorization = `Bearer ${parsed.state.token}`;
    }
  }
  return config;
});

export const authAPI = {
  signup: (data: { email: string; password: string; name: string }) =>
    api.post("/api/auth/signup", data),
  login: (data: { email: string; password: string }) =>
    api.post("/api/auth/login", data),
};

export const scanAPI = {
  scanURL: (url: string) => api.post("/api/scan/url", { url }),
  scanPDF: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post("/api/scan/pdf", formData);
  },
  scanFile: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post("/api/scan/file", formData);
  },
  scanImage: (file: File) => {
    const formData = new FormData();
    formData.append("file", file);
    return api.post("/api/scan/image", formData);
  },
  getHistory: () => api.get("/api/scan/history"),
  getScan: (scanId: string) => api.get(`/api/scan/${scanId}`),
};
