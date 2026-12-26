const Complaint = require("../models/Complaint");
const generateTicketId = require("../utils/generateTicketId");
const User = require("../models/user");

// ======================================================
// 1. RAISE COMPLAINT (Student)
// POST /api/complaints
// ======================================================
const createComplaint = async (req, res, next) => {
  try {
    const { title, description, category, roomOrArea, photoUrl, priority } =
      req.body || {};

    if (!title || !description || !category || !roomOrArea) {
      res.status(400);
      throw new Error(
        "Title, description, category, and room/area are required.",
      );
    }

    // Helper se unique ticket ID generate kar rahe hain (e.g., CMP-2026-001)
    const ticketId = await generateTicketId();

    const complaint = await Complaint.create({
      ticketId,
      studentId: req.user._id,
      hostelId: req.user.hostelId,
      title,
      description,
      category,
      roomOrArea,
      photoUrl: photoUrl || "",
      priority: priority || "medium",
      status: "open",
    });

    res.status(201).json({
      success: true,
      message: `Complaint raised successfully! Ticket ID: ${ticketId}`,
      data: complaint,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 2. GET MY COMPLAINTS (Student tracking)
// GET /api/complaints/my
// ======================================================
const getMyComplaints = async (req, res, next) => {
  try {
    const complaints = await Complaint.find({ studentId: req.user._id })
      .populate({
        path: "assignedTo",
        select: "fullName phone staffDetails.staffType",
        strictPopulate: false,
      })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    console.log("MY COMPLAINTS ERROR:", error); // <-- yeh line add karein
    next(error);
  }
};

// ======================================================
// 3. GET ALL HOSTEL COMPLAINTS (Warden / Matron / Super Admin / Staff)
// GET /api/complaints
// ======================================================
const getComplaints = async (req, res, next) => {
  try {
    const filter = { ...req.hostelFilter };

    // Agar staff login hai, to use sirf wahi complaints dikhengi jo USE assign ki gayi hain
    if (req.user.role === "staff") {
      filter.assignedTo = req.user._id;
    }

    const complaints = await Complaint.find(filter)
      .populate("studentId", "fullName studentDetails.roomNumber phone")
      .populate("assignedTo", "fullName staffDetails.staffType")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: complaints.length,
      data: complaints,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 4. ASSIGN COMPLAINT TO STAFF (Warden / Matron / Super Admin)
// PATCH /api/complaints/:id/assign
// ======================================================
const assignComplaint = async (req, res, next) => {
  try {
    const { staffId } = req.body || {};

    if (!staffId) {
      res.status(400);
      throw new Error("Staff ID is required to assign a complaint.");
    }

    const complaint = await Complaint.findOneAndUpdate(
      { _id: req.params.id, ...req.hostelFilter },
      { assignedTo: staffId, status: "in_progress" },
      { new: true },
    );

    if (!complaint) {
      res.status(404);
      throw new Error("Complaint not found in your hostel.");
    }

    res.status(200).json({
      success: true,
      message: `Ticket ${complaint.ticketId} assigned to staff.`,
      data: complaint,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 5. UPDATE STATUS / RESOLVE COMPLAINT (Warden / Staff)
// PATCH /api/complaints/:id/status
// ======================================================
const updateComplaintStatus = async (req, res, next) => {
  try {
    const { status, resolutionNote } = req.body || {};

    if (!["open", "in_progress", "resolved", "closed"].includes(status)) {
      res.status(400);
      throw new Error("Invalid status value.");
    }

    const query = { _id: req.params.id, ...req.hostelFilter };
    if (req.user.role === "staff") {
      query.assignedTo = req.user._id; // Staff sirf apne assigned ticket ka status badal sake
    }

    const updateData = { status };
    if (resolutionNote) updateData.resolutionNote = resolutionNote;
    if (status === "resolved" || status === "closed") {
      updateData.resolvedAt = new Date();
    }

    const complaint = await Complaint.findOneAndUpdate(query, updateData, {
      new: true,
    });

    if (!complaint) {
      res.status(404);
      throw new Error("Complaint not found or not assigned to you.");
    }

    res.status(200).json({
      success: true,
      message: `Complaint ${complaint.ticketId} marked as ${status}.`,
      data: complaint,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createComplaint,
  getMyComplaints,
  getComplaints,
  assignComplaint,
  updateComplaintStatus,
};
