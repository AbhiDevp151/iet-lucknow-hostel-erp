// mongoose import kiya schema aur model banane ke liye
const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema(
  {
    // Kis user (student ya staff) ki attendance hai
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Kis hostel se juda hai (scope isolation ke liye)
    hostelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hostel",
      required: true,
    },
    // Role alag se save kar rahe hain taaki Warden student aur staff ki attendance alag filter kar sake fast
    userRole: {
      type: String,
      enum: ["student", "staff"],
      required: true,
    },
    // Date string "YYYY-MM-DD" format me (e.g., "2026-12-24") — monthly calendar aur duplicate check aasaan hota hai
    date: {
      type: String,
      required: true,
    },
    // Attendance ka status
    status: {
      type: String,
      enum: ["present", "absent", "on_leave"],
      default: "present",
    },
    // Exact check-in time (jab "Mark Present" ya staff ne shift start dabaya)
    checkInTime: {
      type: Date,
      default: Date.now,
    },
    // Staff ke shift end karne ka time (students ke liye null rahega)
    checkOutTime: {
      type: Date,
      default: null,
    },
    // [NEW Feature] Geo-fencing verification ke liye user ki GPS location jab usne attendance lagayi
    locationCoords: {
      latitude: { type: Number, default: null },
      longitude: { type: Number, default: null },
      isWithinRange: { type: Boolean, default: true },
    },
    // Agar warden ne manually attendance mark/update ki ho to note daal sake
    markedBy: {
      type: String,
      enum: ["self", "warden"],
      default: "self",
    },
  },
  {
    // createdAt aur updatedAt apne aap add honge
    timestamps: true,
  },
);

// Sabse zaroori safety rule: Ek user ek din (date) me sirf EK hi baar attendance laga sakta hai
attendanceSchema.index({ userId: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("Attendance", attendanceSchema);
