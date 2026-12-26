import axiosClient from "./axiosClient";

export const attendanceApi = {
  markAttendance: (coords) => axiosClient.post("/attendance/check-in", coords),
  markCheckOut: (coords) => axiosClient.patch("/attendance/check-out", coords),
  getMyAttendance: (month, year) =>
    axiosClient.get(`/attendance/my-calendar?month=${month}&year=${year}`),
  getMyHistory: () => axiosClient.get("/attendance/my"),
  getHostelLive: () => axiosClient.get("/attendance/live"),
  getLiveSummary: () => axiosClient.get("/attendance/summary"),
  getMyCalendar: (params) =>
    axiosClient.get("/attendance/my-calendar", { params }),
};
