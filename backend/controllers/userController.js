const crypto = require("crypto");
const User = require("../models/user");
const sendEmail = require("../config/mailer");

const sendEmail2 = require("../utils/sendEmail");

// ======================================================
// 1. GET PENDING STUDENTS (Warden / Matron / Super Admin)
// GET /api/users/pending-students
// ======================================================
const getPendingStudents = async (req, res, next) => {
  try {
    // req.hostelFilter checkHostelScope middleware ne set kiya hai!
    // Gargi ki warden ke liye yeh automatic { hostelId: gargiId } ban jayega
    const students = await User.find({
      ...req.hostelFilter,
      role: "student",
      approvalStatus: "pending",
    })
      .populate("hostelId", "name slug")
      .sort({ createdAt: -1 }); // Sabse naye registration upar dikhenge

    res.status(200).json({
      success: true,
      count: students.length,
      data: students,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 2. APPROVE OR REJECT STUDENT (Direct Approval — No Email Link)
// PATCH /api/users/:id/approval
// ======================================================
const updateStudentApproval = async (req, res, next) => {
  try {
    const { action } = req.body; // frontend se "approve" ya "reject" aayega

    if (!["approve", "reject"].includes(action)) {
      res.status(400);
      throw new Error("Action must be either 'approve' or 'reject'.");
    }

    // Check karo ki student exist karta hai aur warden ke hi hostel ka hai
    const student = await User.findOne({
      _id: req.params.id,
      ...req.hostelFilter,
      role: "student",
    });

    if (!student) {
      res.status(404);
      throw new Error("Student not found in your hostel.");
    }

    if (action === "reject") {
      student.approvalStatus = "rejected";
      student.isVerified = false;
      student.verificationToken = null;
      student.verificationTokenExpiry = null;
      await student.save();

      return res.status(200).json({
        success: true,
        message: `${student.fullName}'s registration has been rejected.`,
      });
    }

    // --- DIRECT APPROVE FLOW (No One-Time Email Link) ---
    // Student ne registration ke waqt hi password set kar diya hai,
    // isliye approve karte hi account seedha active/verified kar rahe hain.
    student.approvalStatus = "approved";
    student.isVerified = true;
    student.isEmailVerified = true; // agar model mein yeh field ho to
    student.verificationToken = null;
    student.verificationTokenExpiry = null;
    await student.save();

    res.status(200).json({
      success: true,
      message: `${student.fullName} approved successfully! They can now log in with their email and password.`,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 3. RESEND ONE-TIME VERIFICATION LINK [Optional — Future Use]
// POST /api/users/:id/resend-link
// ======================================================
const resendVerificationLink = async (req, res, next) => {
  try {
    const student = await User.findOne({
      _id: req.params.id,
      ...req.hostelFilter,
      role: "student",
      approvalStatus: "approved",
    });

    if (!student) {
      res.status(404);
      throw new Error("Approved student not found in your hostel.");
    }

    if (student.isVerified) {
      res.status(400);
      throw new Error("Student account is already verified and active.");
    }

    const newToken = crypto.randomBytes(32).toString("hex");
    student.verificationToken = newToken;
    student.verificationTokenExpiry = Date.now() + 48 * 60 * 60 * 1000;
    await student.save();

    const verifyUrl = `${process.env.FRONTEND_URL || "http://localhost:5173"}/verify-link/${newToken}`;

    await sendEmail({
      to: student.email,
      subject: "New Account Activation Link — Hostel ERP",
      html: `
        <p>Here is your new one-time link to set your password (valid for 48 hours):</p>
        <a href="${verifyUrl}">${verifyUrl}</a>
      `,
    });

    console.log(`[DEV TEST RESEND LINK] ${student.email}: ${verifyUrl}`);

    res.status(200).json({
      success: true,
      message: `A new verification link has been sent to ${student.email}.`,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 4. CREATE WARDEN / MATRON (Sirf Super Admin)
// POST /api/users/wardens
// ======================================================
const createWarden = async (req, res) => {
  try {
    const { fullName, email, password, hostelId, role } = req.body;

    // 1. Required fields check
    if (!fullName || !email || !password || !hostelId) {
      return res.status(400).json({
        success: false,
        message: "Full name, email, password, and hostel are required.",
      });
    }

    // 2. Duplicate email check
    const existing = await User.findOne({ email: email.toLowerCase() });
    if (existing) {
      return res.status(400).json({
        success: false,
        message: "An account with this email already exists.",
      });
    }

    // 3. Role sirf warden ya matron allow karo
    const assignedRole = role === "matron" ? "matron" : "warden";

    // 4. Direct approved warden create karo (pre-save hook password hash kar dega)
    const warden = await User.create({
      fullName,
      email: email.toLowerCase(),
      password,
      role: assignedRole,
      hostelId,
      approvalStatus: "approved",
      isVerified: true,
      isEmailVerified: true,
    });

    res.status(201).json({
      success: true,
      message: `${assignedRole} account created successfully!`,
      data: {
        _id: warden._id,
        fullName: warden.fullName,
        email: warden.email,
        role: warden.role,
        hostelId: warden.hostelId,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getPendingStudents,
  updateStudentApproval,
  resendVerificationLink,
  createWarden,
};
