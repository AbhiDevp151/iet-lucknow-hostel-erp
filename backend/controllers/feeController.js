const FeeRecord = require("../models/FeeRecord");

// ======================================================
// 1. CREATE FEE RECORD FOR A STUDENT (Warden / Super Admin)
// POST /api/fees
// ======================================================
const createFeeRecord = async (req, res, next) => {
  try {
    const { studentId, hostelId, feeType, amount, periodLabel } =
      req.body || {};

    if (!studentId || !feeType || !amount || !periodLabel) {
      res.status(400);
      throw new Error(
        "studentId, feeType, amount, and periodLabel are required.",
      );
    }

    // Agar warden hai to hamesha uski hi hostelId use hogi; super_admin body se bhej sakta hai
    const targetHostelId =
      req.user.role === "super_admin" ? hostelId : req.user.hostelId;

    const record = await FeeRecord.create({
      studentId,
      hostelId: targetHostelId,
      feeType,
      amount,
      periodLabel,
      status: "pending",
    });

    res.status(201).json({
      success: true,
      message: "Fee record created successfully.",
      data: record,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 2. GET MY FEE RECORDS (Student)
// GET /api/fees/my
// ======================================================
const getMyFees = async (req, res, next) => {
  try {
    const fees = await FeeRecord.find({ studentId: req.user._id }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: fees.length,
      data: fees,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 4. GET ALL HOSTEL FEE RECORDS (Warden / Matron / Super Admin)
// GET /api/fees
// ======================================================
const getHostelFees = async (req, res, next) => {
  try {
    const fees = await FeeRecord.find(req.hostelFilter)
      .populate(
        "studentId",
        "fullName email studentDetails.roomNumber studentDetails.rollNumber",
      )
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: fees.length,
      data: fees,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 5. VERIFY OR REJECT FEE RECEIPT (Warden / Super Admin)
// PATCH /api/fees/:id/verify
// ======================================================
const verifyFeeRecord = async (req, res, next) => {
  try {
    const { action, remarks } = req.body || {}; // "verify" ya "reject"

    if (!["verify", "reject"].includes(action)) {
      res.status(400);
      throw new Error("Action must be 'verify' or 'reject'.");
    }

    const record = await FeeRecord.findOne({
      _id: req.params.id,
      ...req.hostelFilter,
    });

    if (!record) {
      res.status(404);
      throw new Error("Fee record not found in your hostel.");
    }

    record.status = action === "verify" ? "verified" : "rejected";
    record.verifiedBy = req.user._id;
    record.verifiedAt = new Date();
    record.remarks = remarks || "";
    await record.save();

    res.status(200).json({
      success: true,
      message: `Fee record ${record.status} successfully.`,
      data: record,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 3. SUBMIT FEE RECEIPT (Student payment proof upload)
// POST /api/fees/submit  OR  PATCH /api/fees/:id/submit
// ======================================================
const submitFeeReceipt = async (req, res, next) => {
  try {
    const receiptUrl = req.file
      ? `/uploads/receipts/${req.file.filename}`
      : req.body?.receiptUrl || "";

    const { transactionId, periodLabel, semester, amount, feeType } =
      req.body || {};

    if (!receiptUrl) {
      res.status(400);
      throw new Error("Receipt image/PDF is required.");
    }

    let record;

    // Case 1: Agar existing fee record update ho raha hai (PATCH /api/fees/:id/submit)
    if (req.params.id) {
      record = await FeeRecord.findOne({
        _id: req.params.id,
        studentId: req.user._id,
      });

      if (!record) {
        res.status(404);
        throw new Error("Fee record not found.");
      }

      record.receiptUrl = receiptUrl;
      record.transactionId = transactionId || "";
      record.status = "submitted";
      await record.save();
    } else {
      // Case 2: Agar student form se naya receipt submit kar raha hai (POST /api/fees/submit)
      record = await FeeRecord.create({
        studentId: req.user._id,
        hostelId: req.user.hostelId,
        feeType: feeType || "hostel",
        amount: Number(amount) || 0,
        periodLabel: periodLabel || semester || "Current Semester",
        transactionId: transactionId || "",
        receiptUrl,
        status: "submitted",
      });
    }

    res.status(200).json({
      success: true,
      message: "Receipt submitted! Waiting for warden verification.",
      data: record,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createFeeRecord,
  getMyFees,
  submitFeeReceipt,
  getHostelFees,
  verifyFeeRecord,
};
