const express = require("express");
const router = express.Router();

const {
  createFeeRecord,
  getMyFees,
  submitFeeReceipt,
  getHostelFees,
  verifyFeeRecord,
} = require("../controllers/feeController");

const verifyToken = require("../middlewares/verifyToken");
const authorizeRoles = require("../middlewares/authorizeRoles");
const checkHostelScope = require("../middlewares/CheckHostelScope");
const upload = require("../middlewares/upload");

router.use(verifyToken);

// Student routes
// Student routes
router.get("/my", authorizeRoles("student"), getMyFees);
router.get("/my-fees", authorizeRoles("student"), getMyFees); // <-- yeh line add karein
router.patch("/:id/submit", authorizeRoles("student"), submitFeeReceipt);
router.post("/submit", authorizeRoles("student"), submitFeeReceipt);

// Warden / Matron / Super Admin routes
router.post(
  "/",
  authorizeRoles("warden", "matron", "super_admin"),
  checkHostelScope,
  createFeeRecord,
);
router.get(
  "/",
  authorizeRoles("warden", "matron", "super_admin"),
  checkHostelScope,
  getHostelFees,
);
router.patch(
  "/:id/verify",
  authorizeRoles("warden", "matron", "super_admin"),
  checkHostelScope,
  verifyFeeRecord,
);

// Student routes
router.post(
  "/submit",
  authorizeRoles("student"),
  upload.single("receipt"),
  submitFeeReceipt,
);

module.exports = router;
