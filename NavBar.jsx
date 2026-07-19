// src/components/Navbar.jsx
import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  CarFront,
  User,
  Phone,
  Info,
  ClipboardList,
  Home,
  CircleHelp,
} from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    {
      path: "/",
      label: "Home",
      icon: <Home size={18} />,
    },
    {
      path: "/carList",
      label: "Cars",
      icon: <CarFront size={18} />,
    },
    {
      path: "/my-orders",
      label: "Orders",
      icon: <ClipboardList size={18} />,
    },
    {
      path: "/about",
      label: "About",
      icon: <Info size={18} />,
    },
    {
      path: "/contact",
      label: "Contact",
      icon: <Phone size={18} />,
    },
    {
      path: "/faqs",
      label: "FAQs",
      icon: <CircleHelp size={18} />,
    },
    {
      path: "/AdminLogin",
      label: "Admin Login",
      icon: <User size={18} />,
    },
  ];

  return (
    <>
      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-2xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          
          {/* LOGO */}
          <Link
            to="/"
            className="flex items-center gap-3 group"
          >
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-3 rounded-2xl shadow-lg group-hover:scale-110 transition duration-300">
              <CarFront className="text-white" size={26} />
            </div>

            <div>
              <h1 className="text-2xl font-black text-white tracking-wide">
                CarRental
              </h1>

              <p className="text-xs text-cyan-400 -mt-1">
                Luxury Drive
              </p>
            </div>
          </Link>

          {/* DESKTOP MENU */}
          <ul className="hidden lg:flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-3 rounded-full backdrop-blur-xl">
            {navItems.map((item, index) => (
              <li key={index}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg"
                        : "text-gray-300 hover:bg-white/10 hover:text-white"
                    }`
                  }
                >
                  {item.icon}
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* RIGHT BUTTONS */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              to="/login"
              className="flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:scale-105 transition duration-300 text-white font-semibold shadow-xl"
            >
              <User size={18} />
              Login
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white bg-white/10 border border-white/10 p-3 rounded-xl backdrop-blur-xl"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* MOBILE SIDEBAR */}
      <div
        className={`fixed top-0 ${
          isOpen ? "right-0" : "-right-full"
        } w-[300px] h-screen bg-[#050816]/95 backdrop-blur-2xl border-l border-white/10 z-[100] transition-all duration-500`}
      >
        {/* HEADER */}
        <div className="flex justify-between items-center p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-3 rounded-2xl">
              <CarFront className="text-white" size={24} />
            </div>

            <div>
              <h2 className="text-xl font-black text-white">
                CarRental
              </h2>

              <p className="text-xs text-cyan-400">
                Luxury Drive
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsOpen(false)}
            className="text-white"
          >
            <X size={26} />
          </button>
        </div>

        {/* MOBILE LINKS */}
        <div className="flex flex-col p-6 gap-4">
          {navItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-4 px-5 py-4 rounded-2xl transition duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg"
                    : "text-gray-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              {item.icon}

              <span className="font-medium">
                {item.label}
              </span>
            </NavLink>
          ))}

          {/* LOGIN BUTTON */}
          <Link
            to="/login"
            onClick={() => setIsOpen(false)}
            className="flex items-center justify-center gap-3 mt-6 px-6 py-4 rounded-2xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-xl hover:scale-105 transition duration-300"
          >
            <User size={18} />
            Login / Register
          </Link>
        </div>
      </div>

      {/* OVERLAY */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/70 z-40 lg:hidden"
        ></div>
      )}
    </>
  );
}

export default Navbar;