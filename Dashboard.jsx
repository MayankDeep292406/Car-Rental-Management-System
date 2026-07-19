import React, { useEffect, useState } from "react";

function AdminDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/admin/dashboard", {
      headers: {
        Authorization: localStorage.getItem("token"),
      },
    })
      .then((res) => res.json())
      .then((data) => setData(data));
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard 🚀</h1>

      {data && (
        <div className="grid grid-cols-3 gap-6">
          <div className="bg-gray-800 p-6 rounded">
            <h2>Total Users</h2>
            <p className="text-xl">{data.stats.users}</p>
          </div>

          <div className="bg-gray-800 p-6 rounded">
            <h2>Total Orders</h2>
            <p className="text-xl">{data.stats.orders}</p>
          </div>

          <div className="bg-gray-800 p-6 rounded">
            <h2>Revenue</h2>
            <p className="text-xl">{data.stats.revenue}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;