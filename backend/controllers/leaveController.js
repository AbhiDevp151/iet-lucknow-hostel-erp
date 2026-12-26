const LeaveRequest = require("../models/LeaveRequest");

// @desc   Student applies for leave
// @route  POST /api/leaves
exports.applyLeave = async (req, res) => {
  try {
    const { leaveType, fromDate, toDate, reason, destination } = req.body;

    if (!leaveType || !fromDate || !toDate || !reason || !destination) {
      return res.status(400).json({
        success: false,
        message: "Leave type, dates, reason, aur destination sab zaroori hain.",
      });
    }

    const leave = await LeaveRequest.create({
      studentId: req.user._id,
      hostelId: req.user.hostelId,
      leaveType,
      fromDate,
      toDate,
      reason,
      destination,
    });

    res.status(201).json({
      success: true,
      message: "Leave application submitted successfully.",
      data: leave,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Failed to apply for leave.",
    });
  }
};

// @desc   Student views own leaves
// @route  GET /api/leaves/my-leaves
exports.getMyLeaves = async (req, res) => {
  try {
    const leaves = await LeaveRequest.find({ studentId: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: leaves.length,
      data: leaves,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Failed to fetch leaves.",
    });
  }
};

// @desc   Warden / Matron / Super Admin views hostel leaves
// @route  GET /api/leaves
exports.getAllLeaves = async (req, res) => {
  try {
    const filter =
      req.user.role === "super_admin" ? {} : { hostelId: req.user.hostelId };

    const leaves = await LeaveRequest.find(filter)
      .populate("studentId", "fullName email roomNumber")
      .populate("hostelId", "name")
      .populate("approvedBy", "fullName role")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: leaves.length,
      data: leaves,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Failed to fetch leave requests.",
    });
  }
};

// @desc   Warden / Matron / Super Admin approves or rejects leave
// @route  PATCH /api/leaves/:id/status
exports.updateLeaveStatus = async (req, res) => {
  try {
    const { status, wardenRemarks } = req.body;
    if (!["approved", "rejected"].includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Status must be approved or rejected.",
      });
    }

    const updateData = {
      status,
      wardenRemarks: wardenRemarks || "",
      approvedBy: req.user._id,
    };

    // Approve hone par unique gatePassId generate kar dega
    if (status === "approved") {
      const year = new Date().getFullYear();
      const rand = Math.floor(100 + Math.random() * 900);
      updateData.gatePassId = `GP-${year}-${rand}`;
    }

    const leave = await LeaveRequest.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true },
    );

    if (!leave) {
      return res.status(404).json({
        success: false,
        message: "Leave application not found.",
      });
    }

    res.status(200).json({
      success: true,
      message: `Leave ${status} successfully.`,
      data: leave,
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message || "Failed to update leave status.",
    });
  }
};
