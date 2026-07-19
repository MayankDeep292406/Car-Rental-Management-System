import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  Phone,
  MapPin,
  Fuel,
  Settings,
  Route,
  Shield,
  Star,
} from "lucide-react";

function BookingForm() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const car = state?.car;
  const image = state?.selectedImage || car?.img;

  const goBack = () => navigate("/browseCars");

  const customerId = `CUST-${Date.now()}`;
  const bookingId = `BOOK-${Math.floor(Math.random() * 999999)}`;

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pickupDate: "",
    returnDate: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  if (!car) {
    return (
      <div className="h-screen flex items-center justify-center">
        <button onClick={goBack} className="px-4 py-2 bg-orange-500 text-white rounded-lg">
          Back
        </button>
      </div>
    );
  }

  const basePrice = Number(String(car.price).replace(/[₹,\/day]/g, "")) || 0;

  const pickup = new Date(form.pickupDate);
  const drop = new Date(form.returnDate);

  const valid =
    form.pickupDate &&
    form.returnDate &&
    drop > pickup;

  const days = valid ? Math.ceil((drop - pickup) / (1000 * 60 * 60 * 24)) : 0;

  const total = valid ? basePrice * days : basePrice;

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">

      {/* TOP BAR */}
      <div className="bg-slate-900 text-white px-6 py-4 flex items-center">
        <button onClick={goBack} className="flex items-center gap-2 text-sm">
          <ArrowLeft size={16} /> Back
        </button>

        <h1 className="mx-auto font-semibold text-lg">
          Luxury Car Booking
        </h1>
      </div>

      {/* MAIN */}
      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 p-6">

        {/* LEFT SIDE */}
        <div className="col-span-12 lg:col-span-8 space-y-6">

          {/* CAR CARD */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

            <img
              src={image}
              className="w-full h-72 object-contain bg-gray-50"
              alt={car.name}
            />

            <div className="p-5">
              <h2 className="text-2xl font-bold">{car.name}</h2>
              <p className="text-gray-500 mt-1">
                Premium luxury car with comfort, safety & performance.
              </p>

              <div className="flex gap-4 mt-4 text-sm text-gray-600">
                <span className="flex items-center gap-1">
                  <Fuel size={14} /> Petrol/Diesel
                </span>
                <span className="flex items-center gap-1">
                  <Settings size={14} /> Automatic
                </span>
                <span className="flex items-center gap-1">
                  <Route size={14} /> Unlimited KM
                </span>
              </div>
            </div>
          </div>

          {/* USER FORM */}
          <div className="bg-white rounded-2xl shadow-lg p-5 space-y-3">

            <h3 className="font-semibold text-lg">Customer Details</h3>

            <input name="fullName" onChange={handleChange} placeholder="Full Name" className="input" />
            <input name="phone" onChange={handleChange} placeholder="Mobile Number" className="input" />
            <input name="email" onChange={handleChange} placeholder="Email Address" className="input" />
            <input name="address" onChange={handleChange} placeholder="Address" className="input" />

            <div className="grid grid-cols-2 gap-3">
              <input name="city" onChange={handleChange} placeholder="City" className="input" />
              <input name="state" onChange={handleChange} placeholder="State" className="input" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <input type="date" name="pickupDate" onChange={handleChange} className="input" />
              <input type="date" name="returnDate" onChange={handleChange} className="input" />
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="col-span-12 lg:col-span-4 space-y-5">

          {/* SUMMARY */}
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-lg">

            <h3 className="font-semibold text-lg mb-3">Booking Summary</h3>

            <div className="text-sm space-y-2 text-gray-300">
              <p>Customer ID: {customerId}</p>
              <p>Booking ID: {bookingId}</p>
            </div>

            <hr className="my-4 border-slate-700" />

            <div className="space-y-2 text-sm">

              <div className="flex justify-between">
                <span>Base Price</span>
                <span>₹{basePrice}/day</span>
              </div>

              <div className="flex justify-between">
                <span>Days</span>
                <span>{valid ? days : "Select dates"}</span>
              </div>

              <div className="flex justify-between">
                <span>Total</span>
                <span className="text-orange-400 font-bold">
                  ₹{valid ? total : basePrice}
                </span>
              </div>
            </div>

            <button
              disabled={!valid}
              className={`w-full mt-5 py-3 rounded-xl flex items-center justify-center gap-2
              ${valid ? "bg-orange-500 hover:bg-orange-600" : "bg-gray-600 cursor-not-allowed"}`}
            >
              <CheckCircle2 size={16} />
              Confirm Booking
            </button>
          </div>

          {/* SUPPORT */}
          <div className="bg-white p-4 rounded-2xl shadow">
            <h3 className="font-semibold">Need Help?</h3>
            <p className="text-sm text-gray-500">24/7 Customer Support</p>
            <div className="flex items-center gap-2 text-orange-500 mt-2">
              <Phone size={14} />
              1800-000-000
            </div>
          </div>

        </div>
      </div>

      {/* STYLE */}
      <style>
        {`
        .input {
          width: 100%;
          padding: 12px;
          border: 1px solid #ddd;
          border-radius: 10px;
          outline: none;
          font-size: 14px;
        }
        .input:focus {
          border-color: orange;
        }
        `}
      </style>
    </div>
  );
}

export default BookingForm;