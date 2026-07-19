import React from "react";
import { useNavigate } from "react-router-dom";
import NavBar from "../Components/NavBar/NavBar";
import {
  CarFront,
  ShieldCheck,
  Clock3,
  Star,
  ArrowRight,
  Fuel,
  Gauge,
  Users,
} from "lucide-react";

function Home() {
  const navigate = useNavigate();

  const cars = [
    {
      name: "BMW M4",
      image:
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Lamborghini",
      image:
        "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?q=80&w=1200&auto=format&fit=crop",
    },
    {
      name: "Mercedes AMG",
      image:
        "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="bg-[#050816] text-white overflow-hidden">
      {/* NAVBAR */}
      <NavBar />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center">
        {/* BACKGROUND */}
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1600&auto=format&fit=crop"
          alt="hero"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/75"></div>

        {/* GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent"></div>

        {/* GLOW */}
        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-purple-500/20 blur-[120px] rounded-full"></div>

        {/* CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-10 items-center">
          {/* LEFT */}
          <div>
            <p className="uppercase tracking-[6px] text-cyan-400 mb-4">
              Luxury Car Rental
            </p>

            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
              Drive The
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                Future Ride
              </span>
            </h1>

            <p className="text-gray-300 text-lg leading-8 max-w-xl mb-8">
              Experience luxury, speed & comfort with premium sports cars,
              SUVs and electric vehicles.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate("/BrowseCars")}
                className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 rounded-2xl font-semibold flex items-center gap-2 hover:scale-105 transition"
              >
                Explore Car
                <ArrowRight />
              </button>

              <button
                onClick={() => navigate("/About")}
                className="px-8 py-4 border border-white/20 bg-white/5 backdrop-blur-md rounded-2xl hover:bg-white/10 transition"
              >
                Learn More
              </button>
            </div>

            {/* STATS */}
            <div className="grid grid-cols-3 gap-6 mt-14">
              {[
                { number: "500+", text: "Cars" },
                { number: "10K+", text: "Customers" },
                { number: "24/7", text: "Support" },
              ].map((item, index) => (
                <div key={index}>
                  <h2 className="text-3xl font-bold text-cyan-400">
                    {item.number}
                  </h2>
                  <p className="text-gray-400">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT CARD */}
          <div className="relative">
            <div className="bg-white/10 backdrop-blur-2xl border border-white/10 rounded-[40px] p-6 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1502877338535-766e1452684a?q=80&w=1200&auto=format&fit=crop"
                alt="car"
                className="rounded-3xl h-[420px] w-full object-cover"
              />

              <div className="mt-6 flex justify-between items-center">
                <div>
                  <h3 className="text-3xl font-bold">Porsche 911</h3>
                  <p className="text-gray-300 mt-1">
                    Luxury Sports Car
                  </p>
                </div>

                <button className="bg-cyan-500 p-4 rounded-2xl hover:scale-110 transition">
                  <ArrowRight />
                </button>
              </div>

              {/* FEATURES */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  {
                    icon: <Fuel size={20} />,
                    title: "Petrol",
                  },
                  {
                    icon: <Gauge size={20} />,
                    title: "320 km/h",
                  },
                  {
                    icon: <Users size={20} />,
                    title: "2 Seats",
                  },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="bg-black/30 rounded-2xl p-4 text-center"
                  >
                    <div className="flex justify-center text-cyan-400 mb-2">
                      {item.icon}
                    </div>

                    <p className="text-sm">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="py-24 px-6">
        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-[5px]">
            Our Services
          </p>

          <h2 className="text-5xl font-black mt-4">
            Why Choose Us
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            {
              icon: <CarFront size={45} />,
              title: "Luxury Cars",
              text: "Premium vehicles for your perfect journey.",
            },
            {
              icon: <ShieldCheck size={45} />,
              title: "Safe Booking",
              text: "Trusted & secure online rental process.",
            },
            {
              icon: <Clock3 size={45} />,
              title: "24/7 Support",
              text: "Anytime customer support for your trip.",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="group bg-white/5 border border-white/10 rounded-[30px] p-10 hover:bg-cyan-500/10 transition duration-300 hover:-translate-y-2"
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

      {/* FEATURED CARS */}
      <section className="py-24 bg-[#0a0f25] px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-14 max-w-7xl mx-auto">
          <div>
            <p className="text-cyan-400 uppercase tracking-[5px]">
              Featured Cars
            </p>

            <h2 className="text-5xl font-black mt-3">
              Top Collection
            </h2>
          </div>

          <button
            onClick={() => navigate("/BrowseCars")}
            className="mt-6 md:mt-0 px-6 py-3 border border-cyan-400 text-cyan-400 rounded-xl hover:bg-cyan-500 hover:text-white transition"
          >
            View All
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {cars.map((car, index) => (
            <div
              key={index}
              className="bg-white/5 border border-white/10 rounded-[30px] overflow-hidden hover:-translate-y-2 transition"
            >
              <img
                src={car.image}
                alt={car.name}
                className="h-72 w-full object-cover"
              />

              <div className="p-6">
                <div className="flex justify-between items-center">
                  <h3 className="text-2xl font-bold">
                    {car.name}
                  </h3>

                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star fill="currentColor" size={18} />
                    <span>4.9</span>
                  </div>
                </div>

                <p className="text-gray-400 mt-3">
                  Luxury performance vehicle with premium features.
                </p>

                <button
                  onClick={() => navigate("/BrowseCars")}
                  className="w-full mt-6 py-3 bg-cyan-500 rounded-2xl hover:bg-cyan-400 transition"
                >
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-700"></div>

        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 blur-[150px] rounded-full"></div>

        <div className="relative z-10 text-center px-6">
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            Ready To Ride?
          </h2>

          <p className="text-lg text-white/90 max-w-2xl mx-auto mb-10">
            Book your dream car today and enjoy an unforgettable driving
            experience.
          </p>

          <button
            onClick={() => navigate("/BrowseCars")}
            className="px-10 py-4 bg-black rounded-2xl text-lg font-semibold hover:scale-105 transition"
          >
            🚘 Book Your Car
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-black py-16 px-6 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12">
          {/* LOGO */}
          <div>
            <h2 className="text-3xl font-black text-cyan-400 mb-4">
              CarRental
            </h2>

            <p className="text-gray-400 leading-7">
              Premium luxury car rental platform for comfortable &
              unforgettable journeys.
            </p>
          </div>

          {/* LINKS */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              Quick Links
            </h3>

            <div className="space-y-4 text-gray-400">
              <p className="hover:text-cyan-400 cursor-pointer">
                Home
              </p>

              <p className="hover:text-cyan-400 cursor-pointer">
                Browse Cars
              </p>

              <p className="hover:text-cyan-400 cursor-pointer">
                About
              </p>

              <p className="hover:text-cyan-400 cursor-pointer">
                Contact
              </p>
            </div>
          </div>

          {/* MAP */}
          <div>
            <h3 className="text-xl font-bold mb-6">
              Our Location
            </h3>

            <div className="rounded-3xl overflow-hidden border border-white/10">
              <iframe
                title="map"
                src={`https://maps.google.com/maps?q=${location}&z=13&output=embed`}
                width="100%"
                height="250"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-14 pt-6 text-center text-gray-500">
          © 2026 CarRental. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}

export default Home;