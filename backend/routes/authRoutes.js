const express = require("express");
// express.Router() alag-alag modules ke routes ko organize karne ke kaam aata hai
const router = express.Router();

// Controllers import kiye
const {
  registerStudent,
  loginUser,
  verifyAccountAndSetPassword,
  forgotPassword,
  resetPassword,
  getMe,
  logoutUser,
} = require("../controllers/authController");

// Security middleware import kiya (protected route ke liye)
const verifyToken = require("../middlewares/verifyToken");

// Public Routes (bina login ke access honge)
router.post("/register", registerStudent);
router.post("/login", loginUser);
router.post("/verify-link/:token", verifyAccountAndSetPassword);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.post("/logout", logoutUser);

// Protected Route (pehle verifyToken chalega, phir getMe chalega)
router.get("/me", verifyToken, getMe);

module.exports = router;
