// src/pages/ResetPassword.jsx

import React, { useState } from "react";
import {
  useParams,
  useNavigate,
  Link,
} from "react-router-dom";

import {
  ArrowLeft,
  LockKeyhole,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import API from "../utils/api";

function ResetPassword() {
  const { token } = useParams();

  const navigate = useNavigate();

  const [password, setPassword] = useState("");

  const [confirmPassword, setConfirmPassword] =
    useState("");

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [msg, setMsg] = useState("");

  const [loading, setLoading] = useState(false);

  // PASSWORD VALIDATION
  const passwordValidation = {
    minLength: password.length >= 8,
    upperCase: /[A-Z]/.test(password),
    lowerCase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    specialChar:
      /[!@#$%^&*(),.?":{}|<>]/.test(password),
  };

  // CHECK STRONG PASSWORD
  const isStrongPassword =
    passwordValidation.minLength &&
    passwordValidation.upperCase &&
    passwordValidation.lowerCase &&
    passwordValidation.number &&
    passwordValidation.specialChar;

  // SUBMIT
  const handleSubmit = async (e) => {
    e.preventDefault();

    // PASSWORD MATCH CHECK
    if (password !== confirmPassword) {
      return setMsg(
        "Passwords do not match ❌"
      );
    }

    // STRONG PASSWORD CHECK
    if (!isStrongPassword) {
      return setMsg(
        "Please enter a strong password ❌"
      );
    }

    try {
      setLoading(true);

      const res = await API.post(
        `/auth/reset-password/${token}`,
        {
          password,
        }
      );

      setMsg(
        res.data.message ||
          "Password reset successful ✅"
      );

      // REDIRECT LOGIN
      setTimeout(() => {
        navigate("/login");
      }, 2500);

    } catch (err) {
      setMsg(
        err.response?.data?.message ||
          "Reset failed ❌"
      );
    } finally {
      setLoading(false);
    }
  };

  // VALIDATION UI
  const ValidationItem = ({
    valid,
    text,
  }) => (
    <div className="flex items-center gap-2 text-sm">
      {valid ? (
        <CheckCircle2
          size={18}
          className="text-green-400"
        />
      ) : (
        <XCircle
          size={18}
          className="text-red-400"
        />
      )}

      <span
        className={
          valid
            ? "text-green-400"
            : "text-gray-400"
        }
      >
        {text}
      </span>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#050816] overflow-hidden">

      {/* LEFT SIDE */}
      <div className="hidden lg:flex w-1/2 relative items-center justify-center">

        {/* BACKGROUND */}
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1600&auto=format&fit=crop"
          alt="car"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* GLOW */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>

        {/* CONTENT */}
        <div className="relative z-10 max-w-lg px-10 text-white">

          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 w-20 h-20 rounded-3xl flex items-center justify-center mb-8 shadow-2xl">
            <ShieldCheck size={40} />
          </div>

          <h1 className="text-5xl font-black leading-tight mb-6">
            Secure Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Account
            </span>
          </h1>

          <p className="text-lg text-gray-300 leading-8">
            Create a strong password with uppercase,
            lowercase, numbers, and special
            characters to keep your account secure.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full lg:w-1/2 items-center justify-center px-6 py-10 relative">

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate("/login")}
          className="absolute top-6 left-6 flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/10 text-white px-5 py-3 rounded-2xl hover:bg-cyan-500 transition duration-300"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        {/* CARD */}
        <div className="w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[35px] p-8 shadow-2xl">

          {/* HEADER */}
          <div className="text-center mb-8">

            <div className="w-20 h-20 rounded-3xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center mx-auto mb-5 shadow-2xl">
              <LockKeyhole
                size={35}
                className="text-white"
              />
            </div>

            <h1 className="text-4xl font-black text-white mb-3">
              Reset Password
            </h1>

            <p className="text-gray-400">
              Create a new strong password
            </p>
          </div>

          {/* MESSAGE */}
          {msg && (
            <div
              className={`mb-5 text-center py-3 rounded-2xl font-medium ${
                msg.includes("✅")
                  ? "bg-green-500/10 text-green-400 border border-green-500/20"
                  : "bg-red-500/10 text-red-400 border border-red-500/20"
              }`}
            >
              {msg}
            </div>
          )}

          {/* FORM */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            {/* PASSWORD */}
            <div>
              <label className="block text-gray-300 mb-2">
                New Password
              </label>

              <div className="flex items-center bg-black/30 border border-white/10 rounded-2xl px-4">
                <LockKeyhole
                  className="text-cyan-400"
                  size={20}
                />

                <input
                  type={
                    showPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Enter new password"
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  required
                  className="w-full bg-transparent px-4 py-4 text-white placeholder-gray-500 focus:outline-none"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="text-gray-400"
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="block text-gray-300 mb-2">
                Confirm Password
              </label>

              <div className="flex items-center bg-black/30 border border-white/10 rounded-2xl px-4">
                <LockKeyhole
                  className="text-cyan-400"
                  size={20}
                />

                <input
                  type={
                    showConfirmPassword
                      ? "text"
                      : "password"
                  }
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(
                      e.target.value
                    )
                  }
                  required
                  className="w-full bg-transparent px-4 py-4 text-white placeholder-gray-500 focus:outline-none"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(
                      !showConfirmPassword
                    )
                  }
                  className="text-gray-400"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
            </div>

            {/* PASSWORD RULES */}
            <div className="bg-black/20 rounded-2xl p-4 border border-white/10 space-y-2">

              <ValidationItem
                valid={
                  passwordValidation.minLength
                }
                text="Minimum 8 characters"
              />

              <ValidationItem
                valid={
                  passwordValidation.upperCase
                }
                text="At least one uppercase letter"
              />

              <ValidationItem
                valid={
                  passwordValidation.lowerCase
                }
                text="At least one lowercase letter"
              />

              <ValidationItem
                valid={passwordValidation.number}
                text="At least one number"
              />

              <ValidationItem
                valid={
                  passwordValidation.specialChar
                }
                text="At least one special character"
              />
            </div>

            {/* Forgot BUTTON */}
            <button
              type="submit"
              disabled={
                loading || !isStrongPassword
              }
              className={`w-full py-4 rounded-2xl text-lg font-semibold transition duration-300 shadow-2xl ${
                isStrongPassword
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-[1.02] text-white"
                  : "bg-gray-500 cursor-not-allowed text-white"
              }`}
            >
              {loading
                ? "Sending reset link..."
                : "Send Reset Link"}
            </button>
          </form>

          {/* LOGIN */}
          <p className="text-center text-gray-400 mt-8">
            Remember your password?{" "}
            <Link
              to="/login"
              className="text-cyan-400 hover:text-cyan-300 font-semibold"
            >
              Login
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;