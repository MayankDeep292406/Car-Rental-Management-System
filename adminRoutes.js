const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");

const {
  loginLimiter,
  otpLimiter,
  verifyOtpLimiter,
  resetPasswordLimiter,
} = require("../middleware/rateLimiter");

// =========================
// Admin Login
// POST: /api/admin/login
// =========================
router.post(
  "/login",
  loginLimiter,
  adminController.login
);

// =========================
// Forgot Password - Send OTP
// POST: /api/admin/send-otp
// =========================
router.post(
  "/send-otp",
  otpLimiter,
  adminController.sendOTP
);

// =========================
// Verify OTP
// POST: /api/admin/verify-otp
// =========================
router.post(
  "/verify-otp",
  verifyOtpLimiter,
  adminController.verifyOTP
);

// =========================
// Reset Password
// POST: /api/admin/reset-password
// =========================
router.post(
  "/reset-password",
  resetPasswordLimiter,
  adminController.resetPassword
);

module.exports = router;