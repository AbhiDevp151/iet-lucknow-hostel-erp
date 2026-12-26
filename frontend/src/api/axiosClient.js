import axios from "axios";

// Backend base URL (.env se lega, warna default localhost:5000/api)
const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Reusable Axios instance
const axiosClient = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request Interceptor: Har API call mein JWT token header jodega
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("hostel_erp_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

// Response Interceptor: 401 par auto logout handle karega
axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const isAuthPage =
        window.location.pathname.includes("/login") ||
        window.location.pathname.includes("/register");
      if (!isAuthPage) {
        localStorage.removeItem("hostel_erp_token");
        localStorage.removeItem("hostel_erp_user");
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  },
);

export default axiosClient;
