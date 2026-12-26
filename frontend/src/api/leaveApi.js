import axiosClient from "./axiosClient";

export const leaveApi = {
  applyLeave: (data) => axiosClient.post("/leaves", data),
  getMyLeaves: () => axiosClient.get("/leaves/my-leaves"),
  getAllLeaves: () => axiosClient.get("/leaves"),
  updateLeaveStatus: (id, payload) =>
    axiosClient.patch(`/leaves/${id}/status`, payload),
  verifyGatePass: (gatePassId) =>
    axiosClient.get(`/leaves/verify/${gatePassId}`),
};
