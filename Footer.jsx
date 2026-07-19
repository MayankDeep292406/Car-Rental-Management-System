// src/components/Footer.jsx

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Instagram,
  Twitter,
  ArrowRight,
  CarFront,
} from "lucide-react";

function Footer() {
  const [location, setLocation] = useState("Fetching location...");

  // LIVE LOCATION
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;

          try {
            const res = await fetch(
              `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`
            );

            const data = await res.json();

            setLocation(
              `${data.city || data.locality || "Unknown"}, ${
                data.countryName
              }`
            );
          } catch (error) {
            setLocation("Location unavailable");
          }
        },
        () => {
          setLocation("Permission denied");
        }
      );
    } else {
      setLocation("Geolocation not supported");
    }
  }, []);

  return (
    <footer className="relative bg-[#050816] overflow-hidden border-t border-white/10">
      
      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/10 blur-[120px] rounded-full"></div>

      {/* TOP SECTION */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        
        {/* NEWSLETTER */}
        <div className="bg-white/5 border border-white/10 backdrop-blur-2xl rounded-[40px] p-10 md:p-14 mb-20">
          <div className="grid lg:grid-cols-2 gap-10 items-center">
            
            {/* LEFT */}
            <div>
              <p className="uppercase tracking-[5px] text-cyan-400 mb-4">
                Stay Updated
              </p>

              <h2 className="text-4xl md:text-5xl font-black text-white leading-tight mb-5">
                Subscribe For Premium Car Offers
              </h2>

              <p className="text-gray-400 leading-8">
                Get updates about luxury cars, offers, discounts, and exclusive
                rental deals directly to your inbox.
              </p>
            </div>

            {/* RIGHT */}
            <div className="flex flex-col sm:flex-row gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 bg-black/30 border border-white/10 rounded-2xl px-6 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400"
              />

              <button className="flex items-center justify-center gap-2 bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 rounded-2xl font-semibold hover:scale-105 transition duration-300 shadow-xl">
                Subscribe
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* MAIN FOOTER */}
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-14">
          
          {/* COMPANY */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-3 rounded-2xl">
                <CarFront size={28} />
              </div>

              <div>
                <h2 className="text-3xl font-black text-white">
                  CarRental
                </h2>

                <p className="text-cyan-400 text-sm">
                  Luxury Drive
                </p>
              </div>
            </div>

            <p className="text-gray-400 leading-8">
              Premium luxury car rental platform offering stylish,
              comfortable, and affordable rides for every journey.
            </p>

            {/* SOCIALS */}
            <div className="flex gap-4 mt-8">
              {[
                {
                  icon: <Facebook size={20} />,
                },
                {
                  icon: <Instagram size={20} />,
                },
                {
                  icon: <Twitter size={20} />,
                },
              ].map((item, index) => (
                <button
                  key={index}
                  className="bg-white/5 border border-white/10 hover:bg-cyan-500 hover:scale-110 transition duration-300 p-4 rounded-2xl text-white"
                >
                  {item.icon}
                </button>
              ))}
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">
              Quick Links
            </h3>

            <ul className="space-y-5">
              {[
                {
                  path: "/",
                  name: "Home",
                },
                {
                  path: "/carList",
                  name: "Cars",
                },
                {
                  path: "/about",
                  name: "About Us",
                },
                {
                  path: "/contact",
                  name: "Contact",
                },
                {
                  path: "/faqs",
                  name: "FAQs",
                },
              ].map((item, index) => (
                <li key={index}>
                  <Link
                    to={item.path}
                    className="text-gray-400 hover:text-cyan-400 transition flex items-center gap-3"
                  >
                    <ArrowRight size={16} />
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">
              Services
            </h3>

            <ul className="space-y-5 text-gray-400">
              <li className="flex items-center gap-3">
                <ArrowRight size={16} />
                Luxury Car Rental
              </li>

              <li className="flex items-center gap-3">
                <ArrowRight size={16} />
                Sports Cars
              </li>

              <li className="flex items-center gap-3">
                <ArrowRight size={16} />
                Business Travel
              </li>

              <li className="flex items-center gap-3">
                <ArrowRight size={16} />
                Wedding Cars
              </li>

              <li className="flex items-center gap-3">
                <ArrowRight size={16} />
                Chauffeur Services
              </li>
            </ul>
          </div>

          {/* CONTACT + MAP */}
          <div>
            <h3 className="text-2xl font-bold text-white mb-8">
              Contact Info
            </h3>

            <div className="space-y-5">
              
              {/* LOCATION */}
              <div className="flex items-start gap-4">
                <div className="bg-cyan-500/20 p-3 rounded-2xl text-cyan-400">
                  <MapPin size={22} />
                </div>

                <div>
                  <p className="text-white font-semibold">
                    Live Location
                  </p>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${location}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-cyan-400 transition"
                  >
                    {location}
                  </a>
                </div>
              </div>

              {/* PHONE */}
              <div className="flex items-start gap-4">
                <div className="bg-cyan-500/20 p-3 rounded-2xl text-cyan-400">
                  <Phone size={22} />
                </div>

                <div>
                  <p className="text-white font-semibold">
                    Phone
                  </p>

                  <p className="text-gray-400">
                    +91 9876543210
                  </p>
                </div>
              </div>

              {/* EMAIL */}
              <div className="flex items-start gap-4">
                <div className="bg-cyan-500/20 p-3 rounded-2xl text-cyan-400">
                  <Mail size={22} />
                </div>

                <div>
                  <p className="text-white font-semibold">
                    Email
                  </p>

                  <p className="text-gray-400">
                    support@carrental.com
                  </p>
                </div>
              </div>
            </div>

            {/* MAP */}
            <div className="mt-8 rounded-[30px] overflow-hidden border border-white/10 shadow-2xl">
              <iframe
                title="map"
                width="100%"
                height="220"
                loading="lazy"
                className="w-full"
                src={`https://maps.google.com/maps?q=${location}&z=13&output=embed`}
              ></iframe>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="border-t border-white/10 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          
          <p className="text-gray-500 text-center">
            © {new Date().getFullYear()} CarRental. All rights reserved.
          </p>

          <div className="flex gap-6 text-gray-500">
            <Link
              to="/"
              className="hover:text-cyan-400 transition"
            >
              Privacy Policy
            </Link>

            <Link
              to="/"
              className="hover:text-cyan-400 transition"
            >
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;