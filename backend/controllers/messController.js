const MessFeedback = require("../models/MessFeedback");

// @desc   Student submits meal feedback
// @route  POST /api/mess/feedback
const submitFeedback = async (req, res) => {
  try {
    const { mealType, rating, comment } = req.body;

    if (!mealType || !rating) {
      return res.status(400).json({
        success: false,
        message: "Meal type aur rating zaroori hain.",
      });
    }

    const feedback = await MessFeedback.create({
      studentId: req.user._id,
      hostelId: req.user.hostelId,
      mealType: mealType.toLowerCase(),
      rating: Number(rating),
      comment: comment || "",
      date: req.body.date || new Date(),
    });

    res.status(201).json({
      success: true,
      message: "Feedback submit ho gaya!",
      data: feedback,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Failed to submit feedback.",
    });
  }
};

// @desc   Warden / Matron / Super Admin views all feedback
// @route  GET /api/mess/feedback
const getAllFeedback = async (req, res) => {
  try {
    const filter =
      req.user.role === "super_admin" ? {} : { hostelId: req.user.hostelId };

    const feedbacks = await MessFeedback.find(filter)
      .populate("studentId", "fullName roomNumber")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: feedbacks.length,
      data: feedbacks,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Failed to fetch feedback.",
    });
  }
};

module.exports = {
  submitFeedback,
  getAllFeedback,
};
