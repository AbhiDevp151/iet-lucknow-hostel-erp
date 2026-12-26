// Yeh ek higher-order function hai: hum ise allowed roles ki list pass karte hain
// Example usage in routes: authorizeRoles("warden", "matron", "super_admin")
const authorizeRoles = (...allowedRoles) => {
  // Andar se actual Express middleware function return hota hai
  return (req, res, next) => {
    // Safety check: agar verifyToken pehle nahi chala hoga to req.user undefined hoga
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: "Authentication required before role check.",
      });
    }

    // Check karo ki logged-in user ka role allowedRoles list me shaamil hai ya nahi
    if (!allowedRoles.includes(req.user.role)) {
      // 403 Forbidden: user login to hai, par uske paas is kaam ki permission nahi hai
      return res.status(403).json({
        success: false,
        message: `Access forbidden: '${req.user.role}' is not allowed to perform this action.`,
      });
    }

    // Role match ho gaya -> aage badho
    next();
  };
};

module.exports = authorizeRoles;
