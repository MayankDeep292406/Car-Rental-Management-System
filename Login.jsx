// src/pages/Login.jsx

import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft,
  Mail,
  LockKeyhole,
  CarFront,
} from "lucide-react";

import API from "../utils/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  // LOGIN FUNCTION
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      setLoading(true);

      const res = await API.post("/auth/login", {
        email,
        password,
      });

      // SAVE TOKEN
      localStorage.setItem("token", res.data.token);

      console.log("USER:", res.data.user);

      // REDIRECT
      navigate("/");

    } catch (err) {
      alert(err.response?.data?.message || "Login failed ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex overflow-hidden bg-[#050816]">

      {/* LEFT SIDE */}
      <div className="hidden md:flex w-1/2 relative items-center justify-center overflow-hidden">

        {/* BACKGROUND IMAGE */}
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
        <div className="relative z-10 text-white max-w-lg px-10">
          <div className="flex items-center gap-4 mb-8">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-4 rounded-3xl shadow-2xl">
              <CarFront size={40} />
            </div>

            <div>
              <h1 className="text-4xl font-black">
                CarRental
              </h1>

              <p className="text-cyan-400">
                Luxury Drive Experience
              </p>
            </div>
          </div>

          <h2 className="text-5xl font-black leading-tight mb-6">
            Welcome
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Back!
            </span>
          </h2>

          <p className="text-lg text-gray-300 leading-8">
            Login to access premium luxury cars, manage your bookings,
            and enjoy a smooth rental experience anytime.
          </p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="flex w-full md:w-1/2 items-center justify-center relative px-6">

        {/* BACK BUTTON */}
        <button
          onClick={() => navigate("/BrowseCars")}
          className="absolute top-6 left-6 flex items-center gap-2 bg-white/10 backdrop-blur-xl border border-white/10 text-white px-5 py-3 rounded-2xl hover:bg-cyan-500 transition duration-300"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        {/* LOGIN CARD */}
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] p-8 md:p-10 shadow-2xl"
        >
          {/* TOP */}
          <div className="text-center mb-10">
            <p className="uppercase tracking-[5px] text-cyan-400 mb-3">
              Welcome Back
            </p>

            <h2 className="text-4xl font-black text-white mb-3">
              Login Account
            </h2>

            <p className="text-gray-400">
              Access your account securely
            </p>
          </div>

          {/* EMAIL */}
          <div className="mb-6">
            <label className="block text-gray-300 mb-3 font-medium">
              Email Address
            </label>

            <div className="flex items-center bg-black/30 border border-white/10 rounded-2xl px-4">
              <Mail className="text-cyan-400" size={20} />

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent px-4 py-4 text-white placeholder-gray-500 focus:outline-none"
              />
            </div>
          </div>

          {/* PASSWORD */}
          <div className="mb-4">
            <label className="block text-gray-300 mb-3 font-medium">
              Password
            </label>

            <div className="flex items-center bg-black/30 border border-white/10 rounded-2xl px-4">
              <LockKeyhole
                className="text-cyan-400"
                size={20}
              />

              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent px-4 py-4 text-white placeholder-gray-500 focus:outline-none"
              />
            </div>
          </div>

          {/* RESET PASSWORD */}
          <div className="text-right mb-8">
            <Link
                  to="/forgot-password"
                 className="text-cyan-400 hover:text-cyan-300 transition"
                  >
                 Forgot Password?
                </Link>
          </div>

          {/* LOGIN BUTTON */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-lg hover:scale-[1.02] transition duration-300 shadow-2xl disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

          {/* REGISTER */}
          <p className="text-center text-gray-400 mt-8">
            Don’t have an account?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-cyan-400 cursor-pointer hover:text-cyan-300 font-semibold"
            >
              Sign Up
            </span>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;