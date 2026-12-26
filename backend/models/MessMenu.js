const mongoose = require("mongoose");

const messMenuSchema = new mongoose.Schema(
  {
    // Kis hostel ka mess menu hai (Gargi aur Apala ka alag menu ho sakta hai)
    hostelId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Hostel",
      required: true,
    },
    // Hafte ka din — sirf in 7 me se koi ek
    dayOfWeek: {
      type: String,
      enum: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      required: true,
    },
    // Din ke 4 meals ka khana
    meals: {
      breakfast: { type: String, trim: true, default: "" },
      lunch: { type: String, trim: true, default: "" },
      snacks: { type: String, trim: true, default: "" },
      dinner: { type: String, trim: true, default: "" },
    },
    // Aakhiri baar menu kisne update kiya (Warden ya Mess Secretary)
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// Ek hostel ke liye ek din (e.g., Gargi + Monday) ka sirf EK hi menu record hona chahiye
messMenuSchema.index({ hostelId: 1, dayOfWeek: 1 }, { unique: true });

module.exports = mongoose.model("MessMenu", messMenuSchema);
