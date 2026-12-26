// Node.js ka built-in crypto module — secure random tokens (approval link / reset link) banane ke liye
const crypto = require("crypto");
// Database models
const User = require("../models/user");
const Hostel = require("../models/Hostel");
// Token generators (Step 6 se)
const {
  generateAccessToken,
  generateRefreshToken,
} = require("../utils/generateToken");
// Email helper (Step 7.1 se)
const sendEmail = require("../config/mailer");

// ======================================================
// 1. STUDENT REGISTRATION (Public)
// POST /api/auth/register
// ======================================================
const registerStudent = async (req, res, next) => {
  try {
    const {
      fullName,
      email,
      password, // FIX: Ab registration ke waqt hi password receive kar rahe hain
      phone,
      hostelId,
      rollNumber,
      roomNumber,
      courseBranch,
      fatherName,
      motherName,
      parentEmail,
      parentPhone,
      permanentAddress,
    } = req.body;

    // Basic check: zaroori fields khali to nahi hain
    if (!fullName || !email || !hostelId || !password) {
      res.status(400);
      throw new Error(
        "Full name, email, password, and hostel selection are required.",
      );
    }

    if (password.length < 6) {
      res.status(400);
      throw new Error("Password must be at least 6 characters long.");
    }

    // Check karo ki yeh email pehle se registered to nahi hai
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      res.status(409);
      throw new Error("An account with this email already exists.");
    }

    // Verify karo ki jo hostelId bheji gayi hai woh database me sach me exist karti hai
    const hostel = await Hostel.findById(hostelId);
    if (!hostel) {
      res.status(404);
      throw new Error("Selected hostel not found.");
    }

    // Naya student create karo — password ab yahin save hoga (User.js pre-save hook ise hash kar dega)
    const student = await User.create({
      fullName,
      email: email.toLowerCase(),
      password, // FIX: Password ab DB mein save ho raha hai
      phone,
      role: "student",
      hostelId,
      approvalStatus: "pending", // Default pending rahega jab tak Warden approve na kare
      isVerified: false,
      studentDetails: {
        rollNumber,
        roomNumber,
        courseBranch,
        fatherName,
        motherName,
        parentEmail,
        parentPhone,
        permanentAddress,
      },
    });

    res.status(201).json({
      success: true,
      message:
        "Registration submitted! Once your hostel warden approves your account, you can log in with your email and password.",
      data: {
        id: student._id,
        fullName: student.fullName,
        email: student.email,
        approvalStatus: student.approvalStatus,
      },
    });
  } catch (error) {
    next(error); // Error ko global errorHandler middleware me bhej diya
  }
};

// ======================================================
// 2. LOGIN (Common for Student, Staff, Warden, Matron, Super Admin)
// POST /api/auth/login
// ======================================================
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error("Email and password are required.");
    }

    // User.js me password par 'select: false' lagaya tha, isliye '.select("+password")' zaroori hai
    const user = await User.findOne({ email: email.toLowerCase() })
      .select("+password")
      .populate("hostelId", "name slug");

    if (!user) {
      res.status(401);
      throw new Error("Invalid email or password.");
    }

    // Check karo ki account warden ne approve kiya hai ya nahi
    if (user.approvalStatus !== "approved") {
      res.status(403);
      throw new Error(
        `Your account status is '${user.approvalStatus}'. Please wait for warden approval.`,
      );
    }

    // FIX: Safety guard taaki agar kisi purane account me password missing ho to bcrypt crash na kare
    if (!user.password) {
      res.status(400);
      throw new Error(
        "No password is set for this account. Please delete it from MongoDB and register again.",
      );
    }

    // Check karo ki account active hai (block nahi hua)
    if (!user.isActive) {
      res.status(403);
      throw new Error(
        "Your account has been deactivated. Contact the Chief Warden.",
      );
    }

    // User.js me banaya hua comparePassword helper call kar rahe hain
    const isPasswordMatch = await user.comparePassword(password);
    if (!isPasswordMatch) {
      res.status(401);
      throw new Error("Invalid email or password.");
    }

    // Access aur Refresh JWT tokens generate karo
    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);

    // Refresh token ko httpOnly cookie me store kar rahe hain
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.status(200).json({
      success: true,
      message: "Login successful!",
      accessToken,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
        hostel: user.hostelId, // { _id, name, slug } ya Super Admin ke liye null
        profilePhoto: user.profilePhoto,
      },
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 3. VERIFY ONE-TIME APPROVAL LINK & SET PASSWORD
// POST /api/auth/verify-link/:token
// ======================================================
const verifyAccountAndSetPassword = async (req, res, next) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password || password.length < 6) {
      res.status(400);
      throw new Error("Password must be at least 6 characters long.");
    }

    // Database me aisa user dhundo jiska token match ho aur expiry time abhi bacha ho ($gt: Date.now())
    const user = await User.findOne({
      verificationToken: token,
      verificationTokenExpiry: { $gt: Date.now() },
    }).select("+verificationToken +verificationTokenExpiry");

    if (!user) {
      res.status(400);
      throw new Error(
        "Invalid or expired verification link. Ask your warden to resend the link.",
      );
    }

    // Password set karo (User.js ka pre-save hook ise automatic hash kar dega)
    user.password = password;
    user.isVerified = true;
    // One-time link use ho chuka hai, isliye token clear kar do taki dobara use na ho sake
    user.verificationToken = null;
    user.verificationTokenExpiry = null;

    await user.save();

    res.status(200).json({
      success: true,
      message:
        "Password set successfully! You can now login to your hostel portal.",
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 4. FORGOT PASSWORD (Email par reset link bhejna)
// POST /api/auth/forgot-password
// ======================================================
const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() });

    // Security tip: Agar email na bhi mile tab bhi generic success message de sakte hain (email enumeration attack rokne ke liye)
    if (!user) {
      return res.status(200).json({
        success: true,
        message:
          "If an account exists with this email, a password reset link has been sent.",
      });
    }

    // 32 random bytes se ek secure reset token banao
    const resetToken = crypto.randomBytes(32).toString("hex");
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpiry = Date.now() + 30 * 60 * 1000; // 30 minutes expiry
    await user.save();

    const resetUrl = `${process.env.FRONTEND_URL || "http://localhost:5173"}/reset-password/${resetToken}`;

    await sendEmail({
      to: user.email,
      subject: "Password Reset Request — Hostel ERP",
      html: `
        <h3>Password Reset</h3>
        <p>Click the link below to reset your password (valid for 30 minutes):</p>
        <a href="${resetUrl}">${resetUrl}</a>
      `,
    });

    res.status(200).json({
      success: true,
      message:
        "If an account exists with this email, a password reset link has been sent.",
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 5. RESET PASSWORD (Link se naya password save karna)
// POST /api/auth/reset-password/:token
// ======================================================
const resetPassword = async (req, res, next) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    if (!password || password.length < 6) {
      res.status(400);
      throw new Error("Password must be at least 6 characters long.");
    }

    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpiry: { $gt: Date.now() },
    }).select("+resetPasswordToken +resetPasswordExpiry");

    if (!user) {
      res.status(400);
      throw new Error("Invalid or expired password reset link.");
    }

    user.password = password;
    user.resetPasswordToken = null;
    user.resetPasswordExpiry = null;
    await user.save();

    res.status(200).json({
      success: true,
      message:
        "Password reset successful! You can now login with your new password.",
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 6. GET CURRENT LOGGED-IN USER PROFILE
// GET /api/auth/me (Protected)
// ======================================================
const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select("-password")
      .populate("hostelId", "name slug"); // <-- yeh line hostel ka naam layegi

    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
// ======================================================
// 7. LOGOUT
// POST /api/auth/logout
// ======================================================
const logoutUser = (req, res) => {
  // Refresh token cookie ko browser se clear kar rahe hain
  res.clearCookie("refreshToken");
  res.status(200).json({
    success: true,
    message: "Logged out successfully.",
  });
};

module.exports = {
  registerStudent,
  loginUser,
  verifyAccountAndSetPassword,
  forgotPassword,
  resetPassword,
  getMe,
  logoutUser,
};
