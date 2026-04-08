import axios from "axios";

const api = axios.create({
  // INI ADALAH JALUR UTAMA YANG BARU
  baseURL: "https://venuly-7srz.vercel.app/api",
  headers: {
    "Content-Type": "application/json",
  },
  // Izinkan pengiriman kredensial/cookie jika backend membutuhkannya
  withCredentials: true,
});

// Middleware (Interceptor) untuk menempelkan Token Login otomatis
api.interceptors.request.use((config) => {
  const sessionData = localStorage.getItem("auth-storage");
  if (sessionData) {
    try {
      const parsed = JSON.parse(sessionData);
      const token = parsed?.state?.user?.token || parsed?.user?.token;
      if (token && config.headers) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (err) {
      console.error("Gagal membaca token", err);
    }
  }
  return config;
});

export default api;
