import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUserShield,
  FaEnvelope,
  FaLock,
  FaArrowLeft,
} from "react-icons/fa";

function AdminLogin() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const res = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          role: "Admin",
        }),
      });

      const data = await res.json();

      if (data.success) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("role", data.role);

        navigate("/admin/dashboard");
      } else {
        alert(data.message || "Invalid Credentials");
      }
    } catch (err) {
      alert("Server Error! Please try again.");
      console.error(err);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-black flex justify-center items-center px-4 relative">

      {/* Back Button */}
      <button
        onClick={() => navigate("/")}
        className="absolute top-6 left-6 flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white px-4 py-2 rounded-lg border border-white/20 transition"
      >
        <FaArrowLeft />
        Home
      </button>

      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-8">

        <div className="flex justify-center mb-5">
          <div className="bg-blue-600 p-5 rounded-full shadow-lg">
            <FaUserShield size={40} className="text-white" />
          </div>
        </div>

        <h1 className="text-3xl font-bold text-white text-center">
          Admin Login
        </h1>

        <p className="text-center text-gray-300 mb-8">
          Secure Administration Panel
        </p>

        <form onSubmit={handleLogin}>

          {/* Email */}
          <div className="relative mb-5">
            <FaEnvelope className="absolute left-3 top-4 text-gray-300" />

            <input
              type="email"
              placeholder="Admin Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full pl-10 pr-3 py-3 rounded-lg bg-white/20 border border-gray-500 text-white placeholder-gray-300 outline-none focus:border-blue-400"
            />
          </div>

          {/* Password */}
          <div className="relative mb-6">
            <FaLock className="absolute left-3 top-4 text-gray-300" />

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full pl-10 pr-12 py-3 rounded-lg bg-white/20 border border-gray-500 text-white placeholder-gray-300 outline-none focus:border-blue-400"
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-3 text-white text-xl"
            >
              {showPassword ? "🙈" : "👁"}
            </button>
          </div>

          {/* Login Button */}
          <button
            disabled={loading}
            className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-500 to-cyan-500 text-white font-bold hover:scale-105 transition duration-300 shadow-lg disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        {/* Demo Credentials */}
        <div className="mt-8 bg-slate-800/60 border border-cyan-500 rounded-xl p-4 text-sm">
          <h2 className="text-cyan-400 font-bold mb-2">
            Demo Admin Credentials
          </h2>

          <p className="text-white">
            <strong>Email:</strong> admin@gmail.com
          </p>

          <p className="text-white mt-1">
            <strong>Password:</strong> admin123
          </p>

          <p className="text-gray-400 text-xs mt-3">
            Change these credentials according to your backend database.
          </p>
        </div>

      </div>
    </div>
  );
}

export default AdminLogin;