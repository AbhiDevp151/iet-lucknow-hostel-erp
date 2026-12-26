import dotenv from "dotenv";
import connectDB from "../config/db.js"; // Apni DB connection file ka exact path check kar lein
import User from "../models/user.js";
import Hostel from "../models/Hostel.js";

dotenv.config();

const seedTestUsers = async () => {
  try {
    await connectDB();

    // Pehle Gargi hostel dhundho (agar nahi hai to pehla koi bhi hostel le lo)
    let gargiHostel = await Hostel.findOne({ slug: "gargi" });
    if (!gargiHostel) {
      gargiHostel = await Hostel.findOne();
    }

    if (!gargiHostel) {
      console.log(
        "❌ Database mein koi Hostel nahi mila! Pehle hostel seed karein.",
      );
      process.exit(1);
    }

    const testUsers = [
      {
        fullName: "Chief Warden",
        email: "chiefwarden@ietlucknow.ac.in",
        password: "Admin@12345",
        role: "super_admin",
        status: "approved",
        isEmailVerified: true,
      },
      {
        fullName: "Gargi Hostel Warden",
        email: "warden.gargi@ietlucknow.ac.in",
        password: "Warden@123",
        role: "warden",
        hostelId: gargiHostel._id,
        status: "approved",
        isEmailVerified: true,
      },
      {
        fullName: "Payal Test Student",
        email: "student.gargi@ietlucknow.ac.in",
        password: "Student@123",
        role: "student",
        hostelId: gargiHostel._id,
        status: "approved",
        isEmailVerified: true,
        studentDetails: {
          roomNumber: "204",
          rollNumber: "2600520140001",
          course: "MCA",
        },
      },
    ];

    for (const u of testUsers) {
      const exists = await User.findOne({ email: u.email });
      if (!exists) {
        await User.create(u);
        console.log(`✅ Created: ${u.role} -> ${u.email}`);
      } else {
        console.log(`ℹ️ Already exists: ${u.email}`);
      }
    }

    console.log("🎉 Saare test users ready hain!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seeding error:", error.message);
    process.exit(1);
  }
};

seedTestUsers();
