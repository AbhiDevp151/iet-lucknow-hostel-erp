const mongoose = require("mongoose");

const messFeedbackSchema = new mongoose.Schema(
  {
    // Kis student ne rating di
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Kis hostel ka mess tha
    hostelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hostel",
      required: true,
    },
    // Kis date ke khane ka feedback hai ("YYYY-MM-DD")
    date: {
      type: Date,
      default: Date.now, // UI se date nahi aayegi to apne aap aaj ki date save hogi
    },
    // Kaunsa meal tha
    mealType: {
      type: String,
      enum: ["breakfast", "lunch", "snacks", "dinner"],
      required: true,
    },
    // 1 se 5 star rating
    rating: {
      type: Number,
      required: [true, "Rating zaroori hai"],
      min: [1, "Rating kam se kam 1 honi chahiye"],
      max: [5, "Rating maximum 5 ho sakti hai"],
    },
    // Optional comment (e.g., "Paneer acha tha par roti thandi thi")
    comment: {
      type: String,
      trim: true,
      maxlength: 250,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

// Ek student ek din ke ek meal (jaise 2026-12-23 ka dinner) ko sirf EK baar rate kar sake
messFeedbackSchema.index(
  { studentId: 1, date: 1, mealType: 1 },
  { unique: true },
);

module.exports = mongoose.model("MessFeedback", messFeedbackSchema);
