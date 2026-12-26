import axiosClient from "./axiosClient";

export const feeApi = {
  submitFee: (data) =>
    axiosClient.post("/fees/submit", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  getMyFees: () => axiosClient.get("/fees/my"),
  getAllFees: () => axiosClient.get("/fees"),
  updateFeeStatus: (id, payload) =>
    axiosClient.patch(`/fees/${id}/verify`, payload),
};
