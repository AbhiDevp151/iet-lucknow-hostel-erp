// express framework import kiya jo server aur API routes banane ke kaam aata hai
const express = require("express");

// dotenv import kiya taki .env file ke secret variables (jaise PORT, MONGO_URI) code mein use ho sakein
const dotenv = require("dotenv");

// cors frontend (port 5173) ko backend (port 5000) se data mangwane ki permission deta hai
const cors = require("cors");

// helmet automatic security HTTP headers lagata hai taki common web attacks se bacha ja sake
const helmet = require("helmet");

// morgan har API request ka log (GET / 200 5ms) terminal mein dikhata hai, debugging mein kaafi helpful hai
const morgan = require("morgan");

// Apni banayi hui database connection file ko import kiya
const connectDB = require("./config/db");

// .env file ko memory mein load kiya — yeh hamesha connectDB() call karne se pehle hona chahiye
dotenv.config();

// Cookies (jaise refreshToken) ko read karne ke liye cookie-parser import kiya
const cookieParser = require("cookie-parser");

// Error handling middlewares (Step 6 se)
const { notFound, errorHandler } = require("./middlewares/errorMiddleware");

const noticeRoutes = require("./routes/noticeRoutes");
const authRoutes = require("./routes/authRoutes");
const hostelRoutes = require("./routes/hostelRoutes");
const userRoutes = require("./routes/userRoutes");
const attendanceRoutes = require("./routes/attendanceRoutes");
const complaintRoutes = require("./routes/complaintRoutes");
const feeRoutes = require("./routes/feeRoutes");
const leaveRoutes = require("./routes/leaveRoutes");
const messRoutes = require("./routes/messRoutes");

// .env load karke database connect karo
dotenv.config();
connectDB();

const app = express();

// Core Middlewares
app.use(helmet());
app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
    credentials: true,
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser()); // req.cookies ko enable karta hai
app.use(morgan("dev"));
// API ROUTES MOUNTING section me add karein:
app.use("/api/hostels", hostelRoutes);
app.use("/api/users", userRoutes);
// API ROUTES MOUNTING me add karein:
app.use("/api/attendance", attendanceRoutes);
app.use("/api/complaints", complaintRoutes);
app.use("/api/fees", feeRoutes);
app.use("/api/notices", noticeRoutes);
app.use("/api/leaves", leaveRoutes);
app.use("/api/mess", messRoutes);

// Test Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Hostel ERP Backend Server is running smoothly!",
  });
});

// --- API ROUTES MOUNTING ---
// /api/auth se shuru hone wali saari requests authRoutes.js me jayengi
app.use("/api/auth", authRoutes);

// --- ERROR HANDLERS (Hamesha saare routes ke NEECHE rakhte hain) ---
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
  });
}

module.exports = app;