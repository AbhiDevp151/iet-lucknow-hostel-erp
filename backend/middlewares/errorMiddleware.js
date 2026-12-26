// 1. 404 Not Found Handler: agar koi aisa API URL call kare jo exist hi nahi karta
const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(error); // Error ko neeche wale global errorHandler ko pass kar deta hai
};

// 2. Global Error Handler: Express me 4 parameters (err, req, res, next) wala middleware error handler hota hai
const errorHandler = (err, req, res, next) => {
  // Agar statusCode pehle se set hai (aur 200 nahi hai) to wahi use karo, warna 500 (Internal Server Error)
  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || "Internal Server Error";

  // MongoDB ka common error: galat ObjectId format (e.g., /api/hostels/12345)
  if (err.name === "CastError" && err.kind === "ObjectId") {
    statusCode = 400;
    message = "Invalid ID format provided.";
  }

  // MongoDB duplicate key error (code 11000) — jaise ek hi email se dobara register karna
  if (err.code === 11000) {
    statusCode = 409; // 409 Conflict
    const field = Object.keys(err.keyValue)[0];
    message = `Duplicate value entered for '${field}'. Please use another value.`;
  }

  // Mongoose schema validation error
  if (err.name === "ValidationError") {
    statusCode = 400;
    message = Object.values(err.errors)
      .map((val) => val.message)
      .join(", ");
  }

  res.status(statusCode).json({
    success: false,
    message,
    // Security ke liye error stack trace sirf development mode me dikhayenge, production me nahi
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

module.exports = { notFound, errorHandler };
