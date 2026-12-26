const mongoose = require("mongoose");

const leaveRequestSchema = new mongoose.Schema(
  {
    // Kis student ne chhutti/night-out ke liye apply kiya
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Kis hostel ka student hai
    hostelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hostel",
      required: true,
    },
    // Chhutti ka type
    leaveType: {
      type: String,
      enum: ["day_out", "night_out", "home_visit", "medical"],
      required: true,
    },
    // Kab jana hai aur kab wapas aana hai
    fromDate: {
      type: Date,
      required: [true, "Jaane ki date zaroori hai"],
    },
    toDate: {
      type: Date,
      required: [true, "Wapas aane ki date zaroori hai"],
    },
    // Chhutti ka reason
    reason: {
      type: String,
      required: [true, "Chhutti ka reason likhna zaroori hai"],
      trim: true,
    },
    // Kahan ja rahi hain (destination address / city)
    destination: {
      type: String,
      required: [true, "Destination address zaroori hai"],
      trim: true,
    },
    // Kya parents ko Nodemailer ke zariye email alert bhej diya gaya?
    parentNotified: {
      type: Boolean,
      default: false,
    },
    // Approval ke baad generate hone wala unique Digital Gate Pass ID (e.g., "GP-GARGI-2026-045")
    gatePassId: {
      type: String,
      unique: true,
      sparse: true, // 'sparse: true' ka matlab: jab tak null hai, duplicate error nahi dega; value aane par unique check karega
      default: null,
    },
    // Leave status
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    // Kis warden ne approve/reject kiya
    approvedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    wardenRemarks: {
      type: String,
      trim: true,
      default: "",
    },
    // Gate guard ke track karne ke liye ki student hostel se bahar nikli ya wapas aa gayi
    actualOutTime: {
      type: Date,
      default: null,
    },
    actualInTime: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("LeaveRequest", leaveRequestSchema);
