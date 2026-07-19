// src/pages/Contact.jsx

import React, { useState } from "react";
import NavBar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";
import {
  Phone,
  Mail,
  MapPin,
  Clock3,
  Send,
  MessageCircle,
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`Thank you ${formData.name}! Your message has been sent.`);

    setFormData({
      name: "",
      email: "",
      message: "",
    });
  };

  return (
    <div className="bg-[#050816] text-white overflow-hidden">
      {/* NAVBAR */}
      <NavBar />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* BACKGROUND */}
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1600&auto=format&fit=crop"
          alt="contact"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/80"></div>

        {/* GLOW EFFECT */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>

        <div className="absolute bottom-10 right-10 w-72 h-72 bg-blue-500/20 blur-[120px] rounded-full"></div>

        {/* CONTENT */}
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <p className="uppercase tracking-[6px] text-cyan-400 mb-5">
            Contact Us
          </p>

          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            Let’s Start Your
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Luxury Journey
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 leading-8">
            Have questions about booking your dream car? Our support team is
            available anytime to help you.
          </p>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14">
          
          {/* LEFT SIDE - FORM */}
          <div className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[40px] p-8 md:p-10 shadow-2xl">
            <div className="mb-10">
              <p className="uppercase tracking-[5px] text-cyan-400 mb-3">
                Send Message
              </p>

              <h2 className="text-4xl font-black">
                Get In Touch
              </h2>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-6"
            >
              {/* NAME */}
              <div>
                <label className="block mb-3 text-gray-300 font-medium">
                  Full Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition"
                />
              </div>

              {/* EMAIL */}
              <div>
                <label className="block mb-3 text-gray-300 font-medium">
                  Email Address
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition"
                />
              </div>

              {/* MESSAGE */}
              <div>
                <label className="block mb-3 text-gray-300 font-medium">
                  Your Message
                </label>

                <textarea
                  name="message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  required
                  className="w-full bg-black/30 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition resize-none"
                ></textarea>
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-600 py-4 rounded-2xl text-lg font-semibold hover:scale-[1.02] transition duration-300 shadow-xl"
              >
                <Send size={20} />
                Send Message
              </button>
            </form>
          </div>

          {/* RIGHT SIDE */}
          <div className="flex flex-col justify-center">
            <div className="mb-10">
              <p className="uppercase tracking-[5px] text-cyan-400 mb-3">
                Contact Information
              </p>

              <h2 className="text-5xl font-black leading-tight">
                We’d Love To Hear From You
              </h2>
            </div>

            <p className="text-gray-300 leading-8 text-lg mb-12">
              Whether you need help with booking, pricing, or choosing the
              perfect car — our team is here to assist you anytime.
            </p>

            {/* INFO CARDS */}
            <div className="space-y-6">
              {[
                {
                  icon: <MapPin size={26} />,
                  title: "Address",
                  text: "Aurangabad, Bihar, India",
                },
                {
                  icon: <Phone size={26} />,
                  title: "Phone",
                  text: "+91 8539811490",
                },
                {
                  icon: <Mail size={26} />,
                  title: "Email",
                  text: "support@carrental.com",
                },
                {
                  icon: <Clock3 size={26} />,
                  title: "Working Hours",
                  text: "Mon - Sun (9:00 AM - 9:00 PM)",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-5 bg-white/5 border border-white/10 rounded-3xl p-6 hover:bg-cyan-500/10 transition"
                >
                  <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-4 rounded-2xl text-white">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-1">
                      {item.title}
                    </h3>

                    <p className="text-gray-400">
                      {item.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MAP SECTION */}
      <section className="pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-10 text-center">
            <p className="uppercase tracking-[5px] text-cyan-400 mb-3">
              Visit Us
            </p>

            <h2 className="text-5xl font-black">
              Our Location
            </h2>
          </div>

          <div className="rounded-[40px] overflow-hidden border border-white/10 shadow-2xl">
            <iframe
              title="map"
              src={`https://maps.google.com/maps?q=${location}&z=13&output=embed`}
              width="100%"
              height="500"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </section>

      {/* SUPPORT SECTION */}
      <section className="py-20 bg-[#0b1120] px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-5 rounded-full">
              <MessageCircle size={40} />
            </div>
          </div>

          <h2 className="text-5xl font-black mb-6">
            Need Instant Support?
          </h2>

          <p className="text-gray-300 text-lg leading-8 mb-10">
            Our customer support team is available 24/7 to help you with
            bookings, payments, and rental assistance.
          </p>

          <button className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl text-lg font-semibold hover:scale-105 transition duration-300">
            Contact Support
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default Contact;