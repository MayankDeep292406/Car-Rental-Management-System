import React, { useState, useEffect } from "react";
import {
  Search,
  ArrowLeft,
  Users,
  Fuel,
  Calendar,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import NavBar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";
import API from "../utils/api";
import CarsData from "../data/carsData";

function BrowseCars() {
  const [cars, setCars] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedFuel, setSelectedFuel] = useState("All");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    const fetchCars = async () => {
      try {
        setLoading(true);

        const res = await API.get("/car");

        if (Array.isArray(res.data)) {
          setCars(res.data);
        } else if (Array.isArray(res.data?.cars)) {
          setCars(res.data.cars);
        } else {
          setCars(CarsData);
        }
      } catch (error) {
        console.error("Cars Fetch Error:", error);
        setCars(CarsData);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  const filteredCars = cars.filter((car) => {
    const keyword = search.toLowerCase();

    const matchSearch =
      car?.name?.toLowerCase().includes(keyword);

    const matchFuel =
      selectedFuel === "All" ||
      car?.fuel?.toLowerCase() ===
        selectedFuel.toLowerCase();

    return matchSearch && matchFuel;
  });

  const handleRentNow = (car) => {
    navigate("/booking", {
      state: {
        car,
        selectedImage: car.image,
      },
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050816] text-white">
      <NavBar />

      {/* HERO */}
      <section className="relative h-[420px]">
        <img
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1600"
          alt="Cars"
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/70"></div>

        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">

          <button
            onClick={() => navigate(-1)}
            className="absolute top-8 left-6 flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 border border-white/20"
          >
            <ArrowLeft size={18} />
            Back
          </button>

          <h1 className="text-4xl md:text-6xl font-black text-center mb-4">
            Browse Premium Cars 🚗
          </h1>

          <p className="text-gray-300 mb-8 text-center">
            Find your perfect rental car
          </p>

          <div className="flex flex-col md:flex-row gap-4 w-full max-w-3xl">

            {/* Search */}
            <div className="relative flex-1">
              <Search
                size={20}
                className="absolute left-4 top-4 text-gray-400"
              />

              <input
                type="text"
                placeholder="Search car..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
                className="w-full pl-12 pr-4 py-3 rounded-2xl bg-white/10 border border-white/20"
              />
            </div>

            {/* Fuel Filter */}
            <select
                  value={selectedFuel}
                  onChange={(e) => setSelectedFuel(e.target.value)}
                  className="bg-slate-900 text-white border border-slate-700 px-5 py-3 rounded-xl"
               >
              <option value="All">All Fuel</option>
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="Hybrid">Hybrid</option>
              <option value="Electric">Electric</option>
            </select>

          </div>
        </div>
      </section>

      {/* Cars */}
      <section className="flex-1 px-6 md:px-12 py-16">

        {loading ? (
          <div className="text-center text-cyan-400 text-2xl">
            Loading Cars...
          </div>
        ) : filteredCars.length === 0 ? (
          <div className="text-center text-gray-400 text-xl">
            No Cars Found
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

            {filteredCars.map((car) => (
              <div
                key={car.id}
                className="group bg-[#0A1022] border border-cyan-500/20 rounded-3xl overflow-hidden hover:border-cyan-400 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-64 bg-[#0B1225] flex items-center justify-center overflow-hidden">

                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-contain p-4 group-hover:scale-105 transition-all duration-500"
                  />

                </div>

                {/* Content */}
                <div className="p-5">

                  <h2 className="text-xl font-bold mb-2">
                    {car.name}
                  </h2>

                  <p className="text-gray-400 text-sm mb-4 line-clamp-2">
                    {car.desc}
                  </p>

                  <div className="flex justify-between text-sm text-gray-300 mb-5">

                    <div className="flex items-center gap-1">
                      <Users size={16} />
                      {car.seats}
                    </div>

                    <div className="flex items-center gap-1">
                      <Fuel size={16} />
                      {car.fuel}
                    </div>

                    <div className="flex items-center gap-1">
                      <Calendar size={16} />
                      {car.model}
                    </div>

                  </div>

                  <div className="flex justify-between items-center">

                    <div>
                      <h3 className="text-cyan-400 text-2xl font-bold">
                        ₹{car.price}
                      </h3>

                      <p className="text-gray-500 text-sm">
                        Per Day
                      </p>
                    </div>

                    <button
                      onClick={() =>
                        handleRentNow(car)
                      }
                      className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-xl"
                    >
                      Rent Now
                    </button>

                  </div>
                </div>
              </div>
            ))}

          </div>
        )}
      </section>

      <Footer />
    </div>
  );
}

export default BrowseCars;