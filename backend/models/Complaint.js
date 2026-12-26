const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
  {
    // Har complaint ka human-readable unique ticket number (e.g., "CMP-2026-001")
    ticketId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },
    // Kis student ne complaint ki
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    // Kis hostel ki complaint hai
    hostelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hostel",
      required: true,
    },
    // Complaint ka short title (e.g., "Room 204 ka fan kharab hai")
    title: {
      type: String,
      required: [true, "Complaint title zaroori hai"],
      trim: true,
      maxlength: 120,
    },
    // Poori detail
    description: {
      type: String,
      required: [true, "Problem ki detail likhein"],
      trim: true,
    },
    // Complaint ki category (warden filter kar sake aur sahi staff ko de sake)
    category: {
      type: String,
      enum: [
        "electricity",
        "water",
        "cleaning",
        "mess",
        "furniture",
        "wifi",
        "other",
      ],
      required: true,
    },
    // Location (e.g., "Room 204" ya "2nd Floor Washroom")
    roomOrArea: {
      type: String,
      required: true,
      trim: true,
    },
    // Problem ki photo ka Cloudinary URL (optional)
    photoUrl: {
      type: String,
      default: "",
    },
    // Priority taaki urgent kaam pehle dikhe
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },
    // Kis staff member ko warden ne yeh complaint solve karne ke liye assign ki hai
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    // Complaint ka live status
    status: {
      type: String,
      enum: ["open", "in_progress", "resolved", "closed"],
      default: "open",
    },
    // Staff ya warden ka resolution note (jaise "Fan capacitor replace kar diya")
    resolutionNote: {
      type: String,
      trim: true,
      default: "",
    },
    // Kab solve hui
    resolvedAt: {
      type: Date,
      default: null,
    },
    category: {
      type: String,
      enum: [
        "electrical",
        "plumbing",
        "carpentry",
        "cleaning",
        "wifi",
        "mess",
        "other",
      ],
      required: true,
      lowercase: true, // Taaki "Electrical" aur "electrical" dono chal jayein
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Complaint", complaintSchema);
