import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  ArrowLeft, Upload, User, Mail, Phone, CalendarDays,
  LockKeyhole, Eye, EyeOff, CarFront
} from "lucide-react";

 function Register() {
  const navigate = useNavigate();

  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    gender: "M",
    dob: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const allowed = ["image/jpeg", "image/png", "image/webp"];
    if (!allowed.includes(file.type)) {
      alert("Only JPG, PNG, WEBP allowed");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Image must be below 2MB");
      return;
    }

    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  };

  const validate = () => {
    const e = {};

    if (form.name.trim().length < 3) e.name = "Minimum 3 characters";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Invalid email";

    if (!/^[6-9]\d{9}$/.test(form.mobile))
      e.mobile = "Invalid mobile number";

    if (form.dob) {
      const age =
        new Date().getFullYear() - new Date(form.dob).getFullYear();
      if (age < 18) e.dob = "Must be 18+";
    }

    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(form.password))
      e.password = "Use 8+ chars with upper/lowercase & number";

    if (form.password !== form.confirmPassword)
      e.confirmPassword = "Passwords do not match";

    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleRegister = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);

      const formData = new FormData();
      if (photo) formData.append("photo", photo);

      Object.entries(form).forEach(([k, v]) => formData.append(k, v));
      formData.append("role", "User");

      const res = await fetch(
        `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/register`,
        { method: "POST", body: formData }
      );

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Registration failed");

      alert("Registration successful");
      navigate("/login");
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white flex items-center justify-center p-6">
      <div className="w-full max-w-2xl bg-white/5 border border-white/10 rounded-3xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate(-1)}><ArrowLeft /></button>
          <CarFront />
          <h1 className="text-3xl font-bold">User Registration</h1>
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          <div className="text-center">
            <div className="w-24 h-24 rounded-full overflow-hidden mx-auto border">
              {preview ? <img src={preview} alt="" className="w-full h-full object-cover"/> : <User className="w-full h-full p-5" />}
            </div>
            <label className="cursor-pointer inline-flex gap-2 mt-3">
              <Upload size={18}/> Upload Photo
              <input type="file" hidden onChange={handlePhotoChange}/>
            </label>
          </div>

          <input name="name" placeholder="Full Name" value={form.name} onChange={handleChange} className="w-full p-3 rounded bg-black/30"/>
          {errors.name && <p className="text-red-400">{errors.name}</p>}

          <input name="email" placeholder="Email" value={form.email} onChange={handleChange} className="w-full p-3 rounded bg-black/30"/>
          {errors.email && <p className="text-red-400">{errors.email}</p>}

          <input name="mobile" placeholder="Mobile" value={form.mobile} onChange={handleChange} className="w-full p-3 rounded bg-black/30"/>
          {errors.mobile && <p className="text-red-400">{errors.mobile}</p>}

          <input type="date" name="dob" value={form.dob} onChange={handleChange} className="w-full p-3 rounded bg-black/30"/>
          {errors.dob && <p className="text-red-400">{errors.dob}</p>}

          <div className="relative">
            <input type={showPassword ? "text":"password"} name="password" placeholder="Password" value={form.password} onChange={handleChange} className="w-full p-3 rounded bg-black/30"/>
            <button type="button" className="absolute right-3 top-3" onClick={()=>setShowPassword(!showPassword)}>{showPassword ? <EyeOff/>:<Eye/>}</button>
          </div>
          {errors.password && <p className="text-red-400">{errors.password}</p>}

          <div className="relative">
            <input type={showConfirmPassword ? "text":"password"} name="confirmPassword" placeholder="Confirm Password" value={form.confirmPassword} onChange={handleChange} className="w-full p-3 rounded bg-black/30"/>
            <button type="button" className="absolute right-3 top-3" onClick={()=>setShowConfirmPassword(!showConfirmPassword)}>{showConfirmPassword ? <EyeOff/>:<Eye/>}</button>
          </div>
          {errors.confirmPassword && <p className="text-red-400">{errors.confirmPassword}</p>}

          <button disabled={loading} className="w-full p-3 rounded bg-cyan-600">
            {loading ? "Creating Account..." : "Create Account"}
          </button>

          <p className="text-center">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;