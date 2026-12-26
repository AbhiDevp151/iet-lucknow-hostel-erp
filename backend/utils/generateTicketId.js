const Complaint = require("../models/Complaint");

// Async function kyunki humein database me check karna padega ki is saal kitni complaints aa chuki hain
const generateTicketId = async () => {
  const year = new Date().getFullYear(); // e.g., 2026
  const prefix = `CMP-${year}-`; // e.g., "CMP-2026-"

  // Database me is saal ki sabse aakhiri (latest) complaint dhund rahe hain
  const lastComplaint = await Complaint.findOne({
    ticketId: { $regex: `^${prefix}` }, // regex check: ticketId "CMP-2026-" se shuru hota ho
  }).sort({ createdAt: -1 }); // Sabse nayi complaint upar aayegi

  let nextNumber = 1; // Agar is saal ki pehli complaint hai, to 1 se shuru hoga

  if (lastComplaint) {
    // "CMP-2026-005" ko "-" se tod kar last hissa ("005") nikalenge
    const parts = lastComplaint.ticketId.split("-");
    const lastNumber = parseInt(parts[2], 10);
    nextNumber = lastNumber + 1;
  }

  // padStart(3, "0") number ko hamesha 3 digit ka rakhta hai (e.g., 1 -> "001", 12 -> "012")
  return `${prefix}${String(nextNumber).padStart(3, "0")}`;
};

module.exports = generateTicketId;
