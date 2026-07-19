const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

const {
  loginLimiter,
  otpLimiter,
  verifyOtpLimiter,
  resetPasswordLimiter,
} = require("../middleware/rateLimiter");

// ===========================
// User Register
// POST: /api/users/register
// ===========================
router.post("/register", userController.register);

// ===========================
// User Login
// POST: /api/users/login
// ===========================
router.post(
  "/login",
  loginLimiter,
  userController.login
);

// ===========================
// Forgot Password - Send OTP
// POST: /api/users/send-otp
// ===========================
router.post(
  "/send-otp",
  otpLimiter,
  userController.sendOTP
);

// ===========================
// Verify OTP
// POST: /api/users/verify-otp
// ===========================
router.post(
  "/verify-otp",
  verifyOtpLimiter,
  userController.verifyOTP
);

// ===========================
// Reset Password
// POST: /api/users/reset-password
// ===========================
router.post(
  "/reset-password",
  resetPasswordLimiter,
  userController.resetPassword
);

module.exports = router;