import axiosClient from "./axiosClient";

export const authApi = {
  register: (data) => axiosClient.post("/auth/register", data),
  login: (credentials) => axiosClient.post("/auth/login", credentials),
  logout: () => axiosClient.post("/auth/logout"),
  verifyAndSetPassword: (token, password) =>
    axiosClient.post(`/auth/verify-link/${token}`, { password }),
  resendVerificationLink: (userId) =>
    axiosClient.post(`/auth/resend-link/${userId}`),
  forgotPassword: (email) =>
    axiosClient.post("/auth/forgot-password", { email }),
  resetPassword: (token, password) =>
    axiosClient.post(`/auth/reset-password/${token}`, { password }),
  getMe: () => axiosClient.get("/auth/me"),
};
