const express = require("express");
const router = express.Router();

const {
  getPendingStudents,
  updateStudentApproval,
  resendVerificationLink,
  createWarden,
} = require("../controllers/userController");

const verifyToken = require("../middlewares/verifyToken");
const authorizeRoles = require("../middlewares/authorizeRoles");
const checkHostelScope = require("../middlewares/checkHostelScope");

// Is route file ki SAARI APIs par yeh 3 security gates ek saath lag rahe hain:
// 1. Login check (verifyToken)
// 2. Role check (sirf warden, matron, ya super_admin)
// 3. Hostel Scope lock (checkHostelScope)
router.use(
  verifyToken,
  authorizeRoles("warden", "matron", "super_admin"),
  checkHostelScope,
);

// Sirf Super Admin naya Warden / Matron add kar sakti hai
router.post(
  "/wardens",
  verifyToken,
  authorizeRoles("super_admin"),
  createWarden,
);

router.get("/pending-students", getPendingStudents);
router.patch("/:id/approval", updateStudentApproval);
router.post("/:id/resend-link", resendVerificationLink);

module.exports = router;
