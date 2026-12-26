// Yeh middleware sure karta hai ki kisi ek hostel ki Warden/Matron/Staff/Student
// sirf APNE hi hostel (e.g., Gargi) ka data dekh ya edit kar sake, doosre hostel (Apala) ka nahi
const checkHostelScope = (req, res, next) => {
  // 1. Super Admin (Chief Warden) par koi hostel restriction nahi hoti — woh saare hostels dekh sakte hain
  if (req.user && req.user.role === "super_admin") {
    // req.hostelFilter null rakh rahe hain taaki controller ko pata rahe ki saare hostels ka data laana hai
    req.hostelFilter = {};
    return next();
  }

  // 2. Baaki sabhi roles (warden, matron, staff, student) ke paas ek hostelId hona zaroori hai
  if (!req.user || !req.user.hostelId) {
    return res.status(403).json({
      success: false,
      message: "No hostel is assigned to your account. Contact Chief Warden.",
    });
  }

  // Agar request URL params, query ya body me koi hostelId bheja gaya hai, to check karo ki woh user ke apne hostel se match karta hai ya nahi
  const requestedHostelId =
    req.params.hostelId || req.query.hostelId || req.body?.hostelId;

  if (
    requestedHostelId &&
    requestedHostelId.toString() !== req.user.hostelId.toString()
  ) {
    return res.status(403).json({
      success: false,
      message: "Access denied: You can only access data of your own hostel.",
    });
  }

  // Controller me seedha use karne ke liye filter object set kar rahe hain
  // Example: Model.find(req.hostelFilter) -> Gargi ki warden ke liye automatic { hostelId: <gargi_id> } ban jayega
  req.hostelFilter = { hostelId: req.user.hostelId };

  next();
};

module.exports = checkHostelScope;
