import axiosClient from "./axiosClient";

export const complaintApi = {
  raiseComplaint: (data) => axiosClient.post("/complaints", data),
  getMyComplaints: () => axiosClient.get("/complaints/my-complaints"),
  getAllComplaints: () => axiosClient.get("/complaints"),
  updateStatus: (id, payload) =>
    axiosClient.patch(`/complaints/${id}/status`, payload),
};
