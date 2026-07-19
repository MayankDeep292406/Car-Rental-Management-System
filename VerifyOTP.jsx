import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function VerifyOTP() {
  const [otp, setOtp] = useState("");

  const navigate = useNavigate();

  const email = localStorage.getItem("resetEmail");

  const verifyOTP = async (e) => {
    e.preventDefault();

    const res = await fetch("http://localhost:5000/api/admin/verify-otp", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        otp,
      }),
    });

    const data = await res.json();

    if (data.success) {
      localStorage.setItem("resetToken", data.resetToken);
      navigate("/admin/reset-password");
    } else {
      alert(data.message);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-slate-900">

      <form
        onSubmit={verifyOTP}
        className="bg-white p-8 rounded-xl w-96"
      >
        <h2 className="text-3xl font-bold mb-5 text-center">
          Verify OTP
        </h2>

        <input
          type="text"
          placeholder="Enter OTP"
          className="w-full border p-3 rounded-lg mb-5"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          required
        />

        <button className="w-full bg-green-600 text-white py-3 rounded-lg">
          Verify OTP
        </button>

      </form>

    </div>
  );
}

export default VerifyOTP;