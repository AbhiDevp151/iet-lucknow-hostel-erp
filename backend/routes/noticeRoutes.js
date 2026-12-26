const express = require("express");
const router = express.Router();
const { getNotices, createNotice } = require("../controllers/noticeController");
const verifyToken = require("../middlewares/verifyToken");
const authorizeRoles = require("../middlewares/authorizeRoles");

router.get("/", getNotices); // Public notices list
router.post(
  "/",
  verifyToken,
  authorizeRoles("warden", "matron", "super_admin"),
  createNotice,
);

module.exports = router;
