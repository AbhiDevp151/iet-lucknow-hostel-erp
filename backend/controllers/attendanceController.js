const Attendance = require("../models/Attendance");

// Helper: Aaj ki date ko "YYYY-MM-DD" format me nikalne ke liye (e.g., "2026-12-24")
const getTodayDateString = () => {
  return new Date().toISOString().split("T")[0];
};

// ======================================================
// 1. SELF CHECK-IN (Student / Staff "Mark Present")
// POST /api/attendance/check-in
// ======================================================
const markCheckIn = async (req, res, next) => {
  try {
    const today = getTodayDateString();
    // Optional GPS coordinates agar frontend location bheje (Geo-fencing ke liye)
    const { latitude, longitude } = req.body || {};

    // Check karo ki is user ne aaj pehle hi check-in to nahi kar liya
    const existing = await Attendance.findOne({
      userId: req.user._id,
      date: today,
    });

    if (existing) {
      res.status(409); // 409 Conflict
      throw new Error("Aapne aaj ki attendance pehle hi mark kar di hai.");
    }

    // Naya attendance record create karo
    const attendance = await Attendance.create({
      userId: req.user._id,
      hostelId: req.user.hostelId,
      userRole: req.user.role, // "student" ya "staff"
      date: today,
      status: "present",
      checkInTime: new Date(),
      locationCoords: {
        latitude: latitude || null,
        longitude: longitude || null,
        isWithinRange: true, // Baad me yahan Geo-fence distance calculation joda ja sakta hai
      },
      markedBy: "self",
    });

    res.status(201).json({
      success: true,
      message: "Check-in successful! Aaj ki attendance mark ho gayi.",
      data: attendance,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 2. STAFF CHECK-OUT (Shift khatam hone par)
// PATCH /api/attendance/check-out
// ======================================================
const markCheckOut = async (req, res, next) => {
  try {
    const today = getTodayDateString();

    const attendance = await Attendance.findOne({
      userId: req.user._id,
      date: today,
    });

    if (!attendance) {
      res.status(404);
      throw new Error("Aaj aapne abhi tak check-in nahi kiya hai.");
    }

    if (attendance.checkOutTime) {
      res.status(400);
      throw new Error("Aap aaj pehle hi check-out kar chuke hain.");
    }

    attendance.checkOutTime = new Date();
    await attendance.save();

    res.status(200).json({
      success: true,
      message: "Shift check-out recorded successfully!",
      data: attendance,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 3. MY MONTHLY ATTENDANCE (Student / Staff calendar ke liye)
// GET /api/attendance/my?month=2026-12
// ======================================================

const getMyAttendanceCalendar = async (req, res) => {
  try {
    const year = Number(req.query.year) || new Date().getFullYear();
    const month = Number(req.query.month) || new Date().getMonth() + 1; // 1 - 12

    // Month ke start aur end ki Date range
    const startOfMonth = new Date(year, month - 1, 1, 0, 0, 0, 0);
    const endOfMonth = new Date(year, month, 0, 23, 59, 59, 999);

    // String prefix (agar date "YYYY-MM-DD" string format mein save hai)
    const paddedMonth = String(month).padStart(2, "0");
    const monthPrefix = `${year}-${paddedMonth}`;

    const records = await Attendance.find({
      $and: [
        {
          $or: [{ studentId: req.user._id }, { userId: req.user._id }],
        },
        {
          $or: [
            { date: { $regex: `^${monthPrefix}` } },
            { date: { $gte: startOfMonth, $lte: endOfMonth } },
            { createdAt: { $gte: startOfMonth, $lte: endOfMonth } },
          ],
        },
      ],
    }).sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      month: String(month),
      year: String(year),
      records,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Failed to fetch attendance calendar.",
    });
  }
};

// ======================================================
// 4. WARDEN LIVE ATTENDANCE VIEW (Sirf apne hostel ka data)
// GET /api/attendance/live?date=2026-12-24&role=student
// ======================================================
const getHostelLiveAttendance = async (req, res, next) => {
  try {
    const targetDate = req.query.date || getTodayDateString();
    const { role } = req.query; // optional: "student" ya "staff"

    // req.hostelFilter checkHostelScope middleware ne set kiya hai!
    const filter = {
      ...req.hostelFilter,
      date: targetDate,
    };

    if (role && ["student", "staff"].includes(role)) {
      filter.userRole = role;
    }

    const records = await Attendance.find(filter)
      .populate(
        "userId",
        "fullName email phone studentDetails.roomNumber staffDetails.staffType",
      )
      .sort({ checkInTime: -1 });

    res.status(200).json({
      success: true,
      date: targetDate,
      count: records.length,
      data: records,
    });
  } catch (error) {
    next(error);
  }
};

// 1. Live Attendance Summary (Warden = apna hostel, Chief Warden = saare hostels)
const getAttendanceSummary = async (req, res, next) => {
  try {
    // Aaj ki date YYYY-MM-DD format mein
    const today = req.query.date || new Date().toISOString().split("T")[0];
    const hostelFilter = req.hostelFilter || {};

    // Active approved students fetch karo
    const students = await User.find({
      ...hostelFilter,
      role: "student",
      status: "approved",
    })
      .select("fullName email hostelId studentDetails")
      .populate("hostelId", "name slug");

    // Aaj ke saare attendance records fetch karo
    const records = await Attendance.find({
      ...hostelFilter,
      date: today,
      userRole: "student",
    });

    // Safe Set: sirf valid userId lo (crash-proof)
    const presentIds = new Set(
      records.filter((r) => r.userId).map((r) => r.userId.toString()),
    );

    const presentStudents = [];
    const absentStudents = [];

    students.forEach((student) => {
      if (presentIds.has(student._id.toString())) {
        presentStudents.push(student);
      } else {
        absentStudents.push(student);
      }
    });

    // Chief Warden (super_admin) ke liye Hostel-wise breakdown
    const hostelMap = {};
    students.forEach((student) => {
      const hName = student.hostelId?.name || "Unknown Hostel";
      if (!hostelMap[hName]) {
        hostelMap[hName] = {
          hostelName: hName,
          total: 0,
          present: 0,
          absent: 0,
        };
      }
      hostelMap[hName].total += 1;
      if (presentIds.has(student._id.toString())) {
        hostelMap[hName].present += 1;
      } else {
        hostelMap[hName].absent += 1;
      }
    });

    res.status(200).json({
      success: true,
      date: today,
      totalStudents: students.length,
      presentCount: presentStudents.length,
      absentCount: absentStudents.length,
      hostelBreakdown: Object.values(hostelMap),
      presentStudents,
      absentStudents,
    });
  } catch (error) {
    console.log("ATTENDANCE SUMMARY ERROR:", error);
    next(error);
  }
};

// 2. Kisi ek student ka monthly attendance calendar
const getMyAttendance = async (req, res) => {
  try {
    const records = await Attendance.find({
      $or: [{ studentId: req.user._id }, { userId: req.user._id }],
    })
      .sort({ createdAt: -1 })
      .populate("hostelId", "name slug");

    res.status(200).json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Failed to fetch attendance history.",
    });
  }
};

module.exports = {
  markCheckIn,
  markCheckOut,
  getMyAttendance,
  getHostelLiveAttendance,
  getAttendanceSummary,
  getMyAttendanceCalendar,
};
