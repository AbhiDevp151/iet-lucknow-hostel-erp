const express = require("express");
const router = express.Router();

const {
  markCheckIn,
  markCheckOut,
  getMyAttendance,
  getHostelLiveAttendance,
  getAttendanceSummary,
  getMyAttendanceCalendar,
} = require("../controllers/attendanceController");

const verifyToken = require("../middlewares/verifyToken");
const authorizeRoles = require("../middlewares/authorizeRoles");
const checkHostelScope = require("../middlewares/checkHostelScope");

// Is file ki saari routes login required hain
router.use(verifyToken);

// Student & Staff routes
router.post("/check-in", authorizeRoles("student", "staff"), markCheckIn);
router.patch("/check-out", authorizeRoles("staff"), markCheckOut);
router.get("/my", authorizeRoles("student", "staff"), getMyAttendance);

// Warden / Matron / Super Admin live view (hostel scope lock ke saath)
router.get(
  "/live",
  authorizeRoles("warden", "matron", "super_admin"),
  checkHostelScope,
  getHostelLiveAttendance,
);

// Warden aur Super Admin ke liye live summary
router.get(
  "/summary",
  verifyToken,
  authorizeRoles("warden", "matron", "super_admin"),
  checkHostelScope,
  getAttendanceSummary,
);

// Student ke apne monthly calendar ke liye
router.get(
  "/my-calendar",
  verifyToken,
  authorizeRoles("student"),
  getMyAttendanceCalendar,
);

module.exports = router;
