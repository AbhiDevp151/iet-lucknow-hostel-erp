// JWT verify karne ke liye jsonwebtoken import kiya
const jwt = require("jsonwebtoken");
// Database se user ka fresh status (isActive, role) check karne ke liye User model import kiya
const User = require("../models/user");

const verifyToken = async (req, res, next) => {
  try {
    let token;

    // 1. Pehle check karo ki Authorization header me "Bearer <token>" aaya hai ya nahi
    // Frontend (axiosClient.js) aam taur par token isi header me bhejta hai
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      // "Bearer eyJhbG..." ko space se tod kar index [1] (asli token) nikal liya
      token = req.headers.authorization.split(" ")[1];
    }
    // 2. Backup: agar header me nahi mila, to cookie se check karo (cookie-parser use karne par kaam aata hai)
    else if (req.cookies && req.cookies.accessToken) {
      token = req.cookies.accessToken;
    }

    // Agar dono jagah token nahi mila, to user login nahi hai -> 401 Unauthorized return karo
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Access denied. Please login first.",
      });
    }

    // Token ko JWT_SECRET se verify aur decode kar rahe hain
    // Agar token fake hai ya expire ho chuka hai, to yeh seedha catch block me chala jayega
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Database se user ki latest details nikal rahe hain (password chhod kar)
    // Aisa isliye karte hain taki agar admin ne user ko block (isActive: false) kar diya ho, to purana token kaam na kare
    const user = await User.findById(decoded.userId).select("-password");

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        message: "User account not found or has been deactivated.",
      });
    }

    // User ki poori info req.user me daal di — ab iske baad wale saare middlewares aur controllers req.user use kar payenge
    req.user = user;

    // Sab sahi hai, ab agle middleware ya controller par jao
    next();
  } catch (error) {
    // Agar token expire ho gaya ho ya tamper kiya gaya ho to saaf message bhejo
    return res.status(401).json({
      success: false,
      message:
        error.name === "TokenExpiredError"
          ? "Session expired. Please login again."
          : "Invalid token. Authentication failed.",
    });
  }
};

module.exports = verifyToken;
