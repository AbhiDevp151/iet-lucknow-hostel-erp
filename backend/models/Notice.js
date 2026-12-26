const mongoose = require("mongoose");

const staffTaskSchema = new mongoose.Schema(
  {
    // Kis staff member (guard/cleaning/mess/maintenance) ko task diya gaya hai
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Staff member select karna zaroori hai"],
    },
    // Kis warden/matron ne yeh duty assign ki hai
    assignedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Kis hostel ka kaam hai (scope isolation ke liye)
    hostelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hostel",
      required: true,
    },
    // Kaam ka short title (e.g., "2nd Floor Corridor Safai" ya "Main Gate Night Duty")
    title: {
      type: String,
      required: [true, "Task title zaroori hai"],
      trim: true,
    },
    // Kaam ki detail / instructions
    description: {
      type: String,
      trim: true,
      default: "",
    },
    // Kaam kis area mein hai
    area: {
      type: String,
      trim: true,
      default: "Hostel Campus",
    },
    // Kis date ki duty hai ("YYYY-MM-DD" format me filter karna aasaan hota hai)
    taskDate: {
      type: String,
      required: true,
    },
    // Task ka current status
    status: {
      type: String,
      enum: ["pending", "in_progress", "completed"],
      default: "pending",
    },
    // Kaam poora hone ka proof photo URL (Cloudinary se, optional)
    proofPhotoUrl: {
      type: String,
      default: "",
    },
    // Staff ka comment (e.g., "Corridor clean kar diya hai")
    staffNote: {
      type: String,
      trim: true,
      default: "",
    },
    // Kab complete hua
    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("StaffTask", staffTaskSchema);
