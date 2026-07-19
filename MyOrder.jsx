// src/pages/MyOrders.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../utils/api";
import NavBar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";

 function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  // Fetch user orders on load
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get("/orders/my-orders");
        setOrders(res.data);
      } catch (err) {
        setMsg(err.response?.data?.message || "Failed to load orders ❌");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  // Cancel order
  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this order?")) return;
    try {
      await API.patch(`/orders/${id}/cancel`);
      setOrders((prev) =>
        prev.map((order) =>
          order._id === id ? { ...order, status: "Cancelled" } : order
        )
      );
      setMsg("Order cancelled ✅");
    } catch (err) {
      setMsg(err.response?.data?.message || "Failed to cancel order ❌");
    }
  };

  // Delete order
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this order permanently?")) return;
    try {
      await API.delete(`/orders/${id}`);
      setOrders((prev) => prev.filter((order) => order._id !== id));
      setMsg("Order deleted 🗑️");
    } catch (err) {
      setMsg(err.response?.data?.message || "Failed to delete order ❌");
    }
  };

  // Edit order → navigate with state
  const handleEdit = (order) => {
    navigate("/booking", { state: order });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />

      <section className="bg-gray-900 text-white text-center py-12 mt-0">
        <h1 className="text-3xl font-bold">My Orders</h1>
        <p className="text-gray-300">Manage your car rental bookings</p>
      </section>

      <main className="container mx-auto px-4 py-6 flex-1">
        {msg && (
          <p
            className={`mb-4 text-center font-medium ${
              msg.includes("✅") || msg.includes("🗑️")
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {msg}
          </p>
        )}

        {loading ? (
          <p className="text-center text-gray-500">Loading orders...</p>
        ) : orders.length === 0 ? (
          <p className="text-center text-gray-500">No orders found.</p>
        ) : (
          <div className="grid md:grid-cols-2 gap-6">
            {orders.map((order) => (
              <div
                key={order._id}
                className="bg-white shadow-md rounded-xl p-4 border"
              >
                <img
                  src={order.carImg || "https://via.placeholder.com/300x180"}
                  alt={order.carName}
                  className="w-full h-40 object-cover rounded-lg mb-3"
                />
                <h2 className="font-bold text-xl">{order.carName}</h2>
                <p className="text-gray-600">
                  {order.carModel} • {order.carType}
                </p>
                <p className="text-blue-600 font-bold mt-2">
                  {order.totalPrice} USD
                </p>
                <p className="text-sm text-gray-500">Status: {order.status}</p>
                <p className="text-sm text-gray-500">
                  Booked by: {order.userName}
                </p>

                {/* Buttons */}
                <div className="flex justify-between mt-4">
                  {order.status !== "Cancelled" && (
                    <button
                      onClick={() => handleCancel(order._id)}
                      className="bg-yellow-500 text-white px-3 py-1 rounded-md hover:bg-yellow-600"
                    >
                      Cancel
                    </button>
                  )}
                  <button
                    onClick={() => handleEdit(order)}
                    className="bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(order._id)}
                    className="bg-red-600 text-white px-3 py-1 rounded-md hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default MyOrders;