// mongoose import kiya schema aur model banane ke liye
const mongoose = require("mongoose");

const feeRecordSchema = new mongoose.Schema(
  {
    // Kis student ki fee hai (User collection se reference / foreign key)
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Student ID zaroori hai"],
    },
    // Kis hostel ka record hai (taaki Gargi ki warden sirf Gargi ki fees dekh sake)
    hostelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hostel",
      required: [true, "Hostel ID zaroori hai"],
    },
    // Fee ka type — sirf in 3 me se koi ek ho sakta hai
    feeType: {
      type: String,
      enum: ["hostel_fee", "mess_fee", "hrm_fee"],
      required: [true, "Fee type zaroori hai"],
    },
    // Kitna paisa jama karna hai ya kiya gaya hai
    amount: {
      type: Number,
      required: [true, "Amount zaroori hai"],
      min: [1, "Amount 0 se zyada hona chahiye"],
    },
    // Kis mahine/semester ki fee hai (e.g., "December 2026" ya "Sem 1 - 2026")
    periodLabel: {
      type: String,
      required: true,
      trim: true,
    },
    // Student dwara upload ki gayi fee receipt / payment screenshot ka Cloudinary URL
    receiptUrl: {
      type: String,
      default: "",
    },
    // Optional: UPI/Bank Transaction ID agar student daalna chahe
    transactionId: {
      type: String,
      trim: true,
      default: "",
    },
    // Fee ka current status
    status: {
      type: String,
      enum: ["pending", "submitted", "verified", "rejected"],
      // pending = abhi pay nahi ki, submitted = raseed upload kar di, verified = warden ne confirm kar diya
      default: "pending",
    },
    // Jis warden ne raseed verify ya reject ki uski ID
    verifiedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    // Verify hone ki date
    verifiedAt: {
      type: Date,
      default: null,
    },
    // Agar warden reject kare (jaise blur photo ya galat amount), to reason likh sake
    remarks: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    // createdAt aur updatedAt apne aap add honge
    timestamps: true,
  },
);

// Ek hi student, ek hi period aur ek hi feeType ka duplicate record na bane iske liye compound index
feeRecordSchema.index(
  { studentId: 1, feeType: 1, periodLabel: 1 },
  { unique: true },
);

module.exports = mongoose.model("FeeRecord", feeRecordSchema);
