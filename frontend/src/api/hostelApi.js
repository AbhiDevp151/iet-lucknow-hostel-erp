import axiosClient from "./axiosClient";

export const hostelApi = {
  getAllHostels: () => axiosClient.get("/hostels"),
  getHostelBySlug: (slug) => axiosClient.get(`/hostels/${slug}`),
  createHostel: (data) => axiosClient.post("/hostels", data),
  updateHostel: (id, data) => axiosClient.put(`/hostels/${id}`, data),
  getNotices: () => axiosClient.get("/notices"),
  createNotice: (data) => axiosClient.post("/notices", data),
};
