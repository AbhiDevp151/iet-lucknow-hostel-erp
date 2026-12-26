const Notice = require("../models/Notice");

// @desc   Get all public notices (latest first)
// @route  GET /api/notices
// @access Public
exports.getNotices = async (req, res) => {
  try {
    const notices = await Notice.find()
      .populate("hostelId", "name slug")
      .populate("postedBy", "fullName role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: notices.length,
      data: notices,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Failed to fetch notices.",
    });
  }
};

// @desc   Create a new notice
// @route  POST /api/notices
// @access Warden / Matron / Super Admin
exports.createNotice = async (req, res) => {
  try {
    const { title, message, content, hostelId } = req.body;

    if (!title || !(message || content)) {
      return res.status(400).json({
        success: false,
        message: "Title and message are required.",
      });
    }

    const notice = await Notice.create({
      title,
      message: message || content,
      hostelId: hostelId || req.user?.hostelId || null,
      postedBy: req.user?._id,
    });

    res.status(201).json({
      success: true,
      message: "Notice published successfully.",
      data: notice,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Failed to create notice.",
    });
  }
};
