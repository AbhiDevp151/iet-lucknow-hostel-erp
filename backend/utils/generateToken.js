// jsonwebtoken (jwt) package import kiya jo digital signed tokens banata aur verify karta hai
const jwt = require("jsonwebtoken");

// Access Token banane ka helper function (short-lived: e.g., 1 day)
// Is token me hum user ki ID, role aur hostelId store karte hain (password kabhi nahi rakhte!)
const generateAccessToken = (user) => {
  return jwt.sign(
    {
      // Payload: woh chhota data jo token ke andar encode hota hai
      userId: user._id,
      role: user.role,
      hostelId: user.hostelId || null, // Super Admin ke liye null rahega
    },
    // .env file se secret key utha rahe hain jisse token sign hoga
    process.env.JWT_SECRET,
    {
      // Access token kitne time tak valid rahega (security ke liye short rakha jata hai)
      expiresIn: process.env.JWT_EXPIRES_IN || "1d",
    },
  );
};

// Refresh Token banane ka helper function (long-lived: e.g., 7 days)
// Jab Access Token expire ho jaye, tab user ko bina dobara login kiye naya Access Token dene ke kaam aata hai
const generateRefreshToken = (user) => {
  return jwt.sign(
    {
      userId: user._id,
    },
    // Alag secret key use karna best practice hai; agar .env me nahi hai to JWT_SECRET fallback use karega
    process.env.JWT_REFRESH_SECRET || process.env.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );
};

// Dono functions export kar rahe hain taki authController.js inhe use kar sake
module.exports = {
  generateAccessToken,
  generateRefreshToken,
};
