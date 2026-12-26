import axiosClient from "./axiosClient";

export const staffTaskApi = {
  getMyTasks: () => axiosClient.get("/staff-tasks/my-tasks"),
  getAllTasks: () => axiosClient.get("/staff-tasks"),
  assignTask: (data) => axiosClient.post("/staff-tasks", data),
  updateTaskStatus: (id, status) =>
    axiosClient.patch(`/staff-tasks/${id}/status`, { status }),
};
