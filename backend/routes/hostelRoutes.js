const express = require("express");
const router = express.Router();

const {
  getAllHostels,
  getHostelBySlug,
  createHostel,
  updateHostel,
} = require("../controllers/hostelController");

const verifyToken = require("../middlewares/verifyToken");
const authorizeRoles = require("../middlewares/authorizeRoles");

// Public Routes (bina login ke chalenge — Home & Hostel Detail pages ke liye)
router.get("/", getAllHostels);
router.get("/:slug", getHostelBySlug);

// Protected Admin Routes (sirf Super Admin naya hostel add ya edit kar sakta hai)
router.post("/", verifyToken, authorizeRoles("super_admin"), createHostel);
router.put("/:id", verifyToken, authorizeRoles("super_admin"), updateHostel);

module.exports = router;
