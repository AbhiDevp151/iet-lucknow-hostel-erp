// mongoose import kiya taki hum MongoDB ke liye Schema (data ka naksha) aur Model bana sakein
const mongoose = require("mongoose");

// leadership[] ke andar har authority member (Warden/Matron/Mess Secretary) ka alag structure define kar rahe hain
// Alag sub-schema banane se code clean rehta hai aur validation aasaan hoti hai
const leadershipSchema = new mongoose.Schema({
  // Member ka naam (e.g., "Dr. ABC")
  name: {
    type: String,
    required: [true, "Authority name zaroori hai"], // Validation: agar naam khali hoga to error aayega
    trim: true, // Aage-peeche ke extra spaces apne aap hata dega
  },
  // Member ka pad (role) — sirf inhi 3 options me se koi ek allowed hoga
  designation: {
    type: String,
    enum: [
      "Warden",
      "Matron",
      "Mess Secretary",
      "Assistant Warden",
      "Guard",
      "Cleaning Staff",
      "Lady Guard",
      "General Staff",
    ],
    required: true,
  },
  // Cloudinary se mili hui photo ka URL (public page par photo card dikhane ke liye)
  photoUrl: {
    type: String,
    default: "", // Agar photo upload na hui ho to empty string rahegi
  },
  // Optional: Official contact number ya email public card par dikhane ke liye
  contactEmail: {
    type: String,
    trim: true,
    default: "",
  },
});

// Main Hostel Schema define kar rahe hain
const hostelSchema = new mongoose.Schema(
  {
    // Hostel ka poora naam (e.g., "Gargi Hostel", "Apala Hostel")
    name: {
      type: String,
      required: [true, "Hostel ka naam zaroori hai"],
      unique: true, // Ek hi naam ke 2 hostel nahi ban sakte
      trim: true,
    },
    // URL-friendly chhota naam (e.g., "gargi", "apala") -> frontend me /hostels/gargi ke liye use hoga
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true, // Hamesha small letters me save hoga (e.g., "Gargi" -> "gargi")
      trim: true,
    },
    // Public Home page aur HostelDetail page par dikhne wali main cover photo
    coverImage: {
      type: String,
      default: "",
    },
    // Hostel ke baare me chhota description (About section ke liye)
    about: {
      type: String,
      default: "",
      trim: true,
    },
    // Hostel ki total capacity (kitne students reh sakte hain)
    totalCapacity: {
      type: Number,
      default: 0,
    },
    // Upar banaya hua leadershipSchema yahan array ki tarah store hoga
    leadership: [leadershipSchema],

    // [NEW Feature] Geo-fencing ke liye GPS coordinates (Fake attendance rokne ke liye)
    geoBounds: {
      latitude: {
        type: Number,
        default: null, // Super Admin baad me hostel ki exact location set karega
      },
      longitude: {
        type: Number,
        default: null,
      },
      // Hostel ke center se kitne meter ke andar student ho tabhi attendance lage (e.g., 150 meters)
      radiusMeters: {
        type: Number,
        default: 150,
      },
    },

    // Hostel ke liye attendance window time lock (e.g., "20:00" se "22:00" = raat 8 se 10 baje)
    attendanceWindow: {
      startTime: { type: String, default: "20:00" },
      endTime: { type: String, default: "22:00" },
      isEnabled: { type: Boolean, default: true },
    },

    // Hostel active hai ya temporarily band hai (soft-delete ke kaam aata hai)
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    // Yeh option har document me apne aap 'createdAt' aur 'updatedAt' timestamps add kar deta hai
    timestamps: true,
  },
);

// 'Hostel' naam se model bana kar export kar rahe hain (MongoDB me collection ka naam 'hostels' ban jayega)
module.exports = mongoose.model("Hostel", hostelSchema);
