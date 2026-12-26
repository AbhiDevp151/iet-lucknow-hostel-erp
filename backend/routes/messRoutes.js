const express = require("express");
const router = express.Router();
const {
  submitFeedback,
  getAllFeedback,
} = require("../controllers/messController");
const verifyToken = require("../middlewares/verifyToken");
const authorizeRoles = require("../middlewares/authorizeRoles");

router.use(verifyToken);

router.post("/feedback", authorizeRoles("student"), submitFeedback);
router.get(
  "/feedback",
  authorizeRoles("warden", "matron", "super_admin"),
  getAllFeedback,
);

module.exports = router;
