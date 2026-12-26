// nodemailer package import kiya jo Node.js se email bhejne ka kaam karta hai
const nodemailer = require("nodemailer");

// Transporter banana: yeh batata hai ki email kis service (jaise Gmail) aur account se jayega
const transporter = nodemailer.createTransport({
  service: "gmail", // Gmail SMTP free tier ke liye sabse aasaan hai
  auth: {
    user: process.env.EMAIL_USER, // Aapka Gmail address (.env se)
    pass: process.env.EMAIL_PASS, // Aapka Gmail 'App Password' (normal login password nahi!)
  },
});

// Reusable helper function — jise hum kisi bhi controller (auth, leave, complaint) se call kar sakte hain
const sendEmail = async ({ to, subject, html }) => {
  try {
    // Email ka structure set kar rahe hain
    const mailOptions = {
      from: `"IET Hostel ERP" <${process.env.EMAIL_USER}>`, // Sender ka naam aur email
      to, // Receiver ka email address
      subject, // Email ki subject line
      html, // Styled HTML body (button aur link ke saath)
    };

    // sendMail async function hai jo SMTP server ko email handover karta hai
    const info = await transporter.sendMail(mailOptions);
    console.log(`Email sent to ${to}: ${info.messageId}`);
    return true;
  } catch (error) {
    // Agar email credentials galat hon ya internet issue ho, to server crash na ho, sirf error log ho
    console.error(`Email send failed to ${to}:`, error.message);
    return false;
  }
};

module.exports = sendEmail;
