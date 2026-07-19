// src/pages/About.jsx

import React from "react";
import NavBar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";
import {
  ShieldCheck,
  CarFront,
  Clock3,
  Star,
  Users,
  MapPin,
} from "lucide-react";

function About() {
  return (
    <div className="bg-[#050816] text-white overflow-hidden">
      {/* NAVBAR */}
      <NavBar />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* BACKGROUND IMAGE */}
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1600&auto=format&fit=crop"
          alt="about"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/75"></div>

        {/* GLOW EFFECT */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full"></div>

        {/* CONTENT */}
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <p className="uppercase tracking-[6px] text-cyan-400 mb-5">
            About Our Company
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            Premium Car Rental
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Experience
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-300 leading-8 max-w-3xl mx-auto">
            We provide luxury, comfort, and reliable transportation solutions
            for every journey. Drive your dream car with confidence and style.
          </p>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* IMAGE */}
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-cyan-400 rounded-[40px]"></div>

            <img
              src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=1200&auto=format&fit=crop"
              alt="car rental"
              className="relative rounded-[40px] shadow-2xl w-full h-[500px] object-cover"
            />
          </div>

          {/* TEXT */}
          <div>
            <p className="uppercase tracking-[5px] text-cyan-400 mb-4">
              Who We Are
            </p>

            <h2 className="text-5xl font-black mb-8 leading-tight">
              Luxury Cars For Every Journey
            </h2>

            <p className="text-gray-300 leading-8 mb-6 text-lg">
              Online Car Rental is a modern platform designed to make car
              booking simple, fast, and secure. Whether you need a luxury sports
              car, family SUV, or daily city ride — we have the perfect vehicle
              for you.
            </p>

            <p className="text-gray-400 leading-8 mb-6">
              We combine premium vehicles, affordable pricing, and excellent
              customer service to deliver the best driving experience.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-10">
              {[
                {
                  number: "500+",
                  text: "Luxury Cars",
                },
                {
                  number: "10K+",
                  text: "Happy Clients",
                },
                {
                  number: "24/7",
                  text: "Support",
                },
                {
                  number: "4.9★",
                  text: "Ratings",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white/5 border border-white/10 rounded-3xl p-6"
                >
                  <h3 className="text-3xl font-bold text-cyan-400">
                    {item.number}
                  </h3>

                  <p className="text-gray-400 mt-2">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-24 bg-[#0b1120] px-6">
        <div className="text-center mb-16">
          <p className="uppercase tracking-[5px] text-cyan-400">
            Why Choose Us
          </p>

          <h2 className="text-5xl font-black mt-4">
            Premium Services
          </h2>
        </div>

        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            {
              icon: <CarFront size={45} />,
              title: "Luxury Fleet",
              text: "Choose from premium sports cars, SUVs & luxury sedans.",
            },
            {
              icon: <ShieldCheck size={45} />,
              title: "Secure Booking",
              text: "Safe & trusted online booking experience for customers.",
            },
            {
              icon: <Clock3 size={45} />,
              title: "24/7 Support",
              text: "Our support team is available anytime for your help.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="group bg-white/5 border border-white/10 rounded-[30px] p-10 hover:bg-cyan-500/10 hover:-translate-y-2 transition duration-300"
            >
              <div className="text-cyan-400 mb-6 group-hover:scale-110 transition">
                {item.icon}
              </div>

              <h3 className="text-2xl font-bold mb-4">
                {item.title}
              </h3>

              <p className="text-gray-400 leading-7">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM / EXPERIENCE SECTION */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT */}
          <div>
            <p className="uppercase tracking-[5px] text-cyan-400 mb-4">
              Our Mission
            </p>

            <h2 className="text-5xl font-black mb-8 leading-tight">
              Making Every Ride Comfortable
            </h2>

            <p className="text-gray-300 leading-8 mb-6">
              Our goal is to provide reliable and affordable transportation
              solutions that match your lifestyle and travel needs.
            </p>

            <div className="space-y-6 mt-10">
              {[
                "Affordable pricing with no hidden charges",
                "Premium quality & fully maintained vehicles",
                "Fast online booking process",
                "Trusted by thousands of customers",
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4"
                >
                  <div className="bg-cyan-500 p-2 rounded-full">
                    <Star fill="white" size={16} />
                  </div>

                  <p className="text-gray-300">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1511919884226-fd3cad34687c?q=80&w=1200&auto=format&fit=crop"
              alt="luxury car"
              className="rounded-[40px] w-full h-[500px] object-cover shadow-2xl"
            />

            <div className="absolute bottom-6 left-6 bg-black/70 backdrop-blur-xl border border-white/10 rounded-3xl p-6">
              <div className="flex items-center gap-4">
                <Users className="text-cyan-400" size={40} />

                <div>
                  <h3 className="text-2xl font-bold">
                    10K+ Customers
                  </h3>

                  <p className="text-gray-400">
                    Trusted Worldwide
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* LOCATION SECTION */}
      <section className="py-24 bg-[#0b1120] px-6">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[5px] text-cyan-400">
            Visit Us
          </p>

          <h2 className="text-5xl font-black mt-4">
            Our Location
          </h2>
        </div>

        <div className="max-w-6xl mx-auto rounded-[40px] overflow-hidden border border-white/10 shadow-2xl">
          <iframe
            title="map"
            src={`https://maps.google.com/maps?q=${location}&z=13&output=embed`}
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>

        <div className="flex justify-center mt-8">
          <div className="bg-white/5 border border-white/10 rounded-3xl px-8 py-5 flex items-center gap-4">
            <MapPin className="text-cyan-400" />

            <p className="text-gray-300">
                Aurangabad, Bihar, India
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default About;