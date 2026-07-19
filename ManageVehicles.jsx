import React, { useState, useEffect } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import API from "../../utils/api"; // make sure this points to your API

export default function ManageVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch vehicles from API
  const fetchVehicles = async () => {
    setLoading(true);
    try {
      const res = await API.get("/cars"); // your endpoint
      setVehicles(res.data);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch vehicles");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleEdit = (vehicle) => {
    alert(`Edit vehicle: ${vehicle.title}`);
    // implement edit functionality
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this vehicle?")) {
      // implement delete functionality
      alert(`Delete vehicle ID: ${id}`);
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar />
        <div className="p-6 flex-1">
          <h2 className="text-2xl font-bold mb-6">Manage Vehicles</h2>

          {loading ? (
            <p>Loading vehicles...</p>
          ) : error ? (
            <p className="text-red-600">{error}</p>
          ) : vehicles.length === 0 ? (
            <p>No vehicles found.</p>
          ) : (
            <div className="bg-white p-4 rounded shadow overflow-x-auto">
              <table className="min-w-full border-collapse">
                <thead className="bg-gray-200">
                  <tr>
                    <th className="p-2 border">#</th>
                    <th className="p-2 border">Vehicle Title</th>
                    <th className="p-2 border">Brand</th>
                    <th className="p-2 border">Price Per Day</th>
                    <th className="p-2 border">Fuel Type</th>
                    <th className="p-2 border">Model Year</th>
                    <th className="p-2 border">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {vehicles.map((v, i) => (
                    <tr key={v._id} className="text-center border-t">
                      <td className="p-2 border">{i + 1}</td>
                      <td className="p-2 border">{v.name}</td>
                      <td className="p-2 border">{v.brand || "-"}</td>
                      <td className="p-2 border">₹{v.price}</td>
                      <td className="p-2 border">{v.fuel}</td>
                      <td className="p-2 border">{v.year || "-"}</td>
                      <td className="p-2 border flex justify-center gap-2">
                        <button
                          onClick={() => handleEdit(v)}
                          className="text-blue-500 hover:text-blue-700"
                        >
                          ✏️
                        </button>
                        <button
                          onClick={() => handleDelete(v._id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          ❌
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
