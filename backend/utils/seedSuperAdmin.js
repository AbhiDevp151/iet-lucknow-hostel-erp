// .env file load karne ke liye kyunki yeh script server.js se alag chalegi
const dotenv = require("dotenv");
dotenv.config();

// Database connection aur models import kar rahe hain
const connectDB = require("../config/db");
const User = require("../models/User");
const Hostel = require("../models/Hostel");

const seedData = async () => {
  try {
    // Pehle MongoDB se connect ho jao
    await connectDB();

    // --- 1. GARGI & APALA HOSTELS SEED KARNA ---
    const defaultHostels = [
      {
        name: "Gargi Hostel",
        slug: "gargi",
        about:
          "Gargi Girls Hostel — Safe, disciplined, and supportive residential environment.",
        totalCapacity: 200,
      },
      {
        name: "Apala Hostel",
        slug: "apala",
        about:
          "Apala Girls Hostel — Modern amenities with dedicated academic and residential facilities.",
        totalCapacity: 200,
      },
    ];

    for (const h of defaultHostels) {
      // Check karo ki yeh hostel pehle se database me hai ya nahi
      const exists = await Hostel.findOne({ slug: h.slug });
      if (!exists) {
        await Hostel.create(h);
        console.log(`Hostel created: ${h.name}`);
      } else {
        console.log(`Hostel already exists: ${h.name}`);
      }
    }

    // --- 2. SUPER ADMIN (CHIEF WARDEN) SEED KARNA ---
    // Email aur password .env se uthao, warna default fallback use karo
    const adminEmail =
      process.env.SUPER_ADMIN_EMAIL || "chiefwarden@ietlucknow.ac.in";
    const adminPassword = process.env.SUPER_ADMIN_PASSWORD || "Admin@12345";

    const existingAdmin = await User.findOne({ email: adminEmail });

    if (!existingAdmin) {
      await User.create({
        fullName: "Chief Warden",
        email: adminEmail,
        phone: "9999999999",
        password: adminPassword, // User.js ka pre('save') hook ise automatic hash kar dega
        role: "super_admin",
        hostelId: null, // Super Admin kisi ek hostel tak seemit nahi hota
        approvalStatus: "approved",
        isVerified: true,
        isActive: true,
      });
      console.log(
        `Super Admin created! Email: ${adminEmail} | Password: ${adminPassword}`,
      );
    } else {
      console.log(`Super Admin already exists: ${adminEmail}`);
    }

    // Kaam khatam hone par script ko success code (0) ke saath band kar do
    process.exit(0);
  } catch (error) {
    console.error("Seed Error:", error.message);
    process.exit(1);
  }
};

// Function ko call kar rahe hain
seedData();
