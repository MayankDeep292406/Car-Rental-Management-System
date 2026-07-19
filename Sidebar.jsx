// src/components/admin/Sidebar.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar() {
  return (
    <div className="w-64 bg-gray-800 text-white h-screen p-6 flex flex-col">
      <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
      <nav className="flex flex-col space-y-3">
        <Link to="/admin/dashboard" className="hover:bg-gray-700 px-3 py-2 rounded">
          Dashboard
        </Link>
        <Link to="/admin/post-vehicle" className="hover:bg-gray-700 px-3 py-2 rounded">
          Post Vehicle
        </Link>
        <Link to="/admin/manage-vehicles" className="hover:bg-gray-700 px-3 py-2 rounded">
          Manage Vehicles
        </Link>
      </nav>
    </div>
  );
}
