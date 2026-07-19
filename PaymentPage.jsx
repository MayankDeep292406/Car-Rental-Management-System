import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Payment() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const { car, form, total } = state || {};

  const [card, setCard] = useState({
    number: "",
    name: "",
    expiry: "",
    cvv: "",
  });

  const [loading, setLoading] = useState(false);

  // 💳 Handle Payment
  const handlePayment = () => {
    setLoading(true);

    setTimeout(() => {
      const booking = {
        car,
        user: form,
        total,
        paymentMethod: form.payment,
        date: new Date().toLocaleString(),
      };

      // 💾 Save to localStorage
      const existing = JSON.parse(localStorage.getItem("bookings")) || [];
      localStorage.setItem("bookings", JSON.stringify([...existing, booking]));

      navigate("/success", { state: booking });
    }, 1500); // simulate payment delay
  };

  // ❌ If no data
  if (!car) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        No booking data found 😕
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-black text-white p-6">
      <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-2xl w-full max-w-lg shadow-xl">

        {/* Title */}
        <h1 className="text-3xl font-bold mb-6 text-center">
          💳 Payment
        </h1>

        {/* Car Info */}
        <div className="mb-4">
          <img src={car.img} alt={car.name} className="rounded-xl mb-3" />
          <h2 className="text-xl font-semibold">{car.name}</h2>
          <p className="text-blue-400">{car.price}</p>
        </div>

        {/* User Info */}
        <div className="mb-4 text-sm text-gray-300 space-y-1">
          <p><b>Name:</b> {form.name}</p>
          <p><b>Email:</b> {form.email}</p>
          <p><b>Mobile:</b> {form.mobile}</p>
          <p><b>Payment:</b> {form.payment}</p>
        </div>

        {/* Total */}
        <div className="bg-gray-800 p-4 rounded mb-6">
          <p>Total Amount</p>
          <p className="text-2xl font-bold text-green-400">
            ₹{total}
          </p>
        </div>

        {/* Payment UI */}
        {form.payment === "UPI" && (
          <div className="text-center mb-6">
            <p className="mb-2 text-gray-300">Scan UPI QR</p>
            <img
              src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=test@upi&pn=CarRental&am=${total}`}
              alt="UPI QR"
              className="mx-auto rounded-lg shadow"
            />
          </div>
        )}

        {form.payment === "Card" && (
          <div className="space-y-3 mb-6">
            <input
              type="text"
              placeholder="Card Number"
              maxLength="16"
              className="w-full p-3 rounded bg-gray-800 border border-gray-600"
              onChange={(e) => setCard({ ...card, number: e.target.value })}
            />
            <input
              type="text"
              placeholder="Card Holder Name"
              className="w-full p-3 rounded bg-gray-800 border border-gray-600"
              onChange={(e) => setCard({ ...card, name: e.target.value })}
            />
            <div className="flex gap-3">
              <input
                type="text"
                placeholder="MM/YY"
                maxLength="5"
                className="w-full p-3 rounded bg-gray-800 border border-gray-600"
                onChange={(e) => setCard({ ...card, expiry: e.target.value })}
              />
              <input
                type="password"
                placeholder="CVV"
                maxLength="3"
                className="w-full p-3 rounded bg-gray-800 border border-gray-600"
                onChange={(e) => setCard({ ...card, cvv: e.target.value })}
              />
            </div>
          </div>
        )}

        {form.payment === "Cash" && (
          <div className="text-center mb-6 text-yellow-400">
            💵 Pay at Pickup Location
          </div>
        )}

        {/* Pay Button */}
        <button
          onClick={handlePayment}
          disabled={loading}
          className={`w-full py-3 rounded-xl transition ${
            loading
              ? "bg-gray-600 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          {loading ? "Processing..." : "Pay Now"}
        </button>

        {/* Back */}
        <button
          onClick={() => navigate(-1)}
          className="mt-4 text-gray-400 hover:text-white w-full"
        >
          ← Back
        </button>
      </div>
    </div>
  );
}