const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    // User Name
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 50,
    },

    // Email
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Please enter a valid email"],
    },

    // Hashed Password
    password: {
      type: String,
      required: true,
      minlength: 8,
    },

    // User Role
    role: {
      type: String,
      enum: ["User", "Admin"],
      default: "User",
    },

    // OTP for Forgot Password
    otp: {
      type: String,
      default: null,
    },

    // OTP Expiry
    otpExpire: {
      type: Date,
      default: null,
    },

    // Email Verification
    isVerified: {
      type: Boolean,
      default: false,
    },

    // Last Login
    lastLogin: {
      type: Date,
      default: null,
    },

    // Profile Image
    profileImage: {
      type: String,
      default: "",
    },

    // Phone Number
    phone: {
      type: String,
      default: "",
    },

    // Address
    address: {
      type: String,
      default: "",
    },

    // City
    city: {
      type: String,
      default: "",
    },

    // State
    state: {
      type: String,
      default: "",
    },

    // Country
    country: {
      type: String,
      default: "India",
    },

    // Pincode
    pincode: {
      type: String,
      default: "",
    },

    // Account Status
    status: {
      type: String,
      enum: ["Active", "Inactive", "Blocked"],
      default: "Active",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);