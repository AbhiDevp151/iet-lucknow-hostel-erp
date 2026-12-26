const express = require("express");
const router = express.Router();
const {
  applyLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus,
} = require("../controllers/leaveController");
const verifyToken = require("../middlewares/verifyToken");
const authorizeRoles = require("../middlewares/authorizeRoles");

router.use(verifyToken);

// Student routes
router.post("/", authorizeRoles("student"), applyLeave);
router.get("/my-leaves", authorizeRoles("student"), getMyLeaves);

// Warden / Matron / Super Admin routes
router.get(
  "/",
  authorizeRoles("warden", "matron", "super_admin"),
  getAllLeaves,
);
router.patch(
  "/:id/status",
  authorizeRoles("warden", "matron", "super_admin"),
  updateLeaveStatus,
);

module.exports = router;
