const express = require("express");
const router = express.Router();

const {
  createComplaint,
  getMyComplaints,
  getComplaints,
  assignComplaint,
  updateComplaintStatus,
} = require("../controllers/complaintController");

const verifyToken = require("../middlewares/verifyToken");
const authorizeRoles = require("../middlewares/authorizeRoles");
const checkHostelScope = require("../middlewares/CheckHostelScope");

router.use(verifyToken);

// Student routes
router.post("/", authorizeRoles("student"), createComplaint);
router.get("/my", authorizeRoles("student"), getMyComplaints);

// Warden / Matron / Super Admin / Staff routes
router.get(
  "/",
  authorizeRoles("warden", "matron", "super_admin", "staff"),
  checkHostelScope,
  getComplaints,
);

router.patch(
  "/:id/assign",
  authorizeRoles("warden", "matron", "super_admin"),
  checkHostelScope,
  assignComplaint,
);

router.patch(
  "/:id/status",
  authorizeRoles("warden", "matron", "super_admin", "staff"),
  checkHostelScope,
  updateComplaintStatus,
);

router.get("/my-complaints", authorizeRoles("student"), getMyComplaints);

module.exports = router;
