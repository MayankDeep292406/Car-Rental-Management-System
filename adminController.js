const Admin = require("../models/Admin");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const transporter = require("../config/mail");

/* ==========================
   ADMIN LOGIN
========================== */
exports.login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    const admin = await Admin.findOne({ email, role });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    const match = await bcrypt.compare(password, admin.password);

    if (!match) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: admin._id,
        role: admin.role,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    res.status(200).json({
      success: true,
      token,
      role: admin.role,
      message: "Login Successful",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

/* ==========================
   SEND OTP
========================== */
exports.sendOTP = async (req, res) => {
  try {
    const { email } = req.body;

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    const otp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    const hashedOTP = await bcrypt.hash(otp, 10);

    admin.otp = hashedOTP;
    admin.otpExpire = Date.now() + 5 * 60 * 1000;

    await admin.save();

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: email,
      subject: "Admin Password Reset OTP",
      html: `
        <h2>Password Reset</h2>

        <p>Your OTP is:</p>

        <h1 style="color:blue">${otp}</h1>

        <p>Valid for 5 minutes.</p>
      `,
    });

    res.json({
      success: true,
      message: "OTP Sent Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

/* ==========================
   VERIFY OTP
========================== */
exports.verifyOTP = async (req, res) => {
  try {
    const { email, otp } = req.body;

    const admin = await Admin.findOne({ email });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    if (admin.otpExpire < Date.now()) {
      return res.status(400).json({
        success: false,
        message: "OTP Expired",
      });
    }

    const validOTP = await bcrypt.compare(otp, admin.otp);

    if (!validOTP) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP",
      });
    }

    const resetToken = jwt.sign(
      {
        id: admin._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "10m",
      }
    );

    res.json({
      success: true,
      message: "OTP Verified",
      resetToken,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

/* ==========================
   RESET PASSWORD
========================== */
exports.resetPassword = async (req, res) => {
  try {
    const { resetToken, password } = req.body;

    const decoded = jwt.verify(
      resetToken,
      process.env.JWT_SECRET
    );

    const admin = await Admin.findById(decoded.id);

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: "Admin not found",
      });
    }

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?#&]).{8,}$/;

    if (!passwordRegex.test(password)) {
      return res.status(400).json({
        success: false,
        message:
          "Password must contain uppercase, lowercase, number and special character.",
      });
    }

    const hash = await bcrypt.hash(password, 10);

    admin.password = hash;
    admin.otp = null;
    admin.otpExpire = null;

    await admin.save();

    res.json({
      success: true,
      message: "Password Updated Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Invalid or Expired Token",
    });
  }
};