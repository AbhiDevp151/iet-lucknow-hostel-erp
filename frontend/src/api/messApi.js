import axiosClient from "./axiosClient";

export const messApi = {
  getWeeklyMenu: (hostelId) =>
    axiosClient.get(`/mess/menu${hostelId ? `?hostelId=${hostelId}` : ""}`),
  updateWeeklyMenu: (data) => axiosClient.put("/mess/menu", data),
  submitFeedback: (data) => axiosClient.post("/mess/feedback", data),
  getFeedbackReport: () => axiosClient.get("/mess/feedback"),
};
