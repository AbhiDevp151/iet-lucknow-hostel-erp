// mongoose ko import kar rahe hain; yeh Node.js aur MongoDB ke beech bridge (ODM) ka kaam karta hai
const mongoose = require("mongoose");

// Ek async function bana rahe hain kyunki database se connect hone mein network ke hisaab se kuch milliseconds/seconds lagte hain
const connectDB = async () => {
  try {
    // process.env.MONGO_URI hamari .env file se secret database link uthata hai
    // await tab tak rukta hai jab tak connection ya toh pass ho jaye ya fail
    const conn = await mongoose.connect(process.env.MONGO_URI);

    // Agar connection successful ho jaye, toh terminal mein host ka naam print hoga (verification ke liye)
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    // Agar password galat ho, internet band ho ya IP allow na ho, toh error yahan pakda jayega
    console.error(`MongoDB Connection Error: ${error.message}`);

    // process.exit(1) ka matlab hai ki bina database ke server chalane ka koi fayda nahi, isliye app ko error code (1) ke saath band kar do
    process.exit(1);
  }
};

// Is function ko export kar rahe hain taki ise server.js mein import karke call kar sakein
module.exports = connectDB;
