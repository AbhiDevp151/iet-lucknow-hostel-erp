const Hostel = require("../models/Hostel");

// ======================================================
// 1. GET ALL ACTIVE HOSTELS (Public Route — Home Page ke liye)
// GET /api/hostels
// ======================================================
const getAllHostels = async (req, res, next) => {
  try {
    // sirf active hostels la rahe hain; leadership aur geoBounds ko public list me lightweight rakhne ke liye chhoda ja sakta hai
    const hostels = await Hostel.find({ isActive: true }).select(
      "name slug coverImage about totalCapacity leadership",
    );

    res.status(200).json({
      success: true,
      count: hostels.length,
      data: hostels,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 2. GET SINGLE HOSTEL BY SLUG (Public Route — /hostels/:slug)
// GET /api/hostels/:slug
// ======================================================
const getHostelBySlug = async (req, res, next) => {
  try {
    // URL se slug (e.g., 'gargi' ya 'apala') nikal kar lowercase me search kar rahe hain
    const hostel = await Hostel.findOne({
      slug: req.params.slug.toLowerCase(),
      isActive: true,
    });

    if (!hostel) {
      res.status(404);
      throw new Error("Hostel not found.");
    }

    res.status(200).json({
      success: true,
      data: hostel,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 3. CREATE NEW HOSTEL (Super Admin Only)
// POST /api/hostels
// ======================================================
const createHostel = async (req, res, next) => {
  try {
    const { name, slug, about, totalCapacity, coverImage, geoBounds } =
      req.body;

    if (!name || !slug) {
      res.status(400);
      throw new Error("Hostel name and slug are required.");
    }

    // Check karo ki same slug pehle se exist to nahi karta
    const existing = await Hostel.findOne({ slug: slug.toLowerCase() });
    if (existing) {
      res.status(409);
      throw new Error("A hostel with this slug already exists.");
    }

    const hostel = await Hostel.create({
      name,
      slug: slug.toLowerCase(),
      about: about || "",
      totalCapacity: totalCapacity || 0,
      coverImage: coverImage || "",
      geoBounds: geoBounds || {},
    });

    res.status(201).json({
      success: true,
      message: `${hostel.name} created successfully!`,
      data: hostel,
    });
  } catch (error) {
    next(error);
  }
};

// ======================================================
// 4. UPDATE HOSTEL DETAILS / LEADERSHIP / GEO-BOUNDS (Super Admin Only)
// PUT /api/hostels/:id
// ======================================================
const updateHostel = async (req, res, next) => {
  try {
    // findByIdAndUpdate ke options:
    // new: true -> update hone ke baad wala naya document return karega
    // runValidators: true -> schema validation rules update par bhi chalenge
    const hostel = await Hostel.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!hostel) {
      res.status(404);
      throw new Error("Hostel not found.");
    }

    res.status(200).json({
      success: true,
      message: "Hostel updated successfully!",
      data: hostel,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllHostels,
  getHostelBySlug,
  createHostel,
  updateHostel,
};
