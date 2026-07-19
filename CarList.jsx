// src/pages/CarList.jsx

import React, { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  MapPin,
  Car,
  Package,
  Search,
  ArrowLeft,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import NavBar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";

import API from "../utils/api";
import carsData from "../data/carsData";

// Shown if a car has no image, or its image fails to load
const FALLBACK_CAR_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='400' height='220' viewBox='0 0 400 220'>
      <rect width='400' height='220' fill='#1a1a1a'/>
      <text x='50%' y='50%' fill='#666' font-size='16' font-family='sans-serif' text-anchor='middle' dy='.3em'>
        Image not available
      </text>
    </svg>`
  );

const PRICE_RANGES = [
  { key: "0-5000", label: "₹0 - ₹5000", min: 0, max: 5000 },
  { key: "5000-10000", label: "₹5000 - ₹10000", min: 5000, max: 10000 },
  { key: "10000-15000", label: "₹10000 - ₹15000", min: 10000, max: 15000 },
  { key: "15000+", label: "₹15000+", min: 15000, max: Infinity },
];

function daysBetween(start, end) {
  if (!start || !end) return 1;
  const startDate = new Date(start);
  const endDate = new Date(end);
  const diff = Math.round((endDate - startDate) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
}

function CarList() {
  const navigate = useNavigate();

  // ================= STATE =================

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  // Search
  const [search, setSearch] = useState("");

  // Top Booking Bar
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [pickupLocation, setPickupLocation] = useState("Munich Airport");
  const [returnLocation, setReturnLocation] = useState("Hamburg-Eppendorf");
  const [selectedCar, setSelectedCar] = useState(null);

  // Filters
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedFuel, setSelectedFuel] = useState("All");
  const [selectedGear, setSelectedGear] = useState("All");
  const [priceRanges, setPriceRanges] = useState([]);
  const [sortBy, setSortBy] = useState("popular");

  // ================= FETCH =================

  useEffect(() => {
    const fetchCars = async () => {
      try {
        const res = await API.get("/cars");

        if (res.data?.length > 0) {
          setCars(res.data);
        } else {
          setCars(carsData);
        }
      } catch (err) {
        setCars(carsData);
      } finally {
        setLoading(false);
      }
    };

    fetchCars();
  }, []);

  // ================= FILTERED + SORTED CARS =================

  const filteredCars = useMemo(() => {
    let data = [...cars];

    if (search) {
      data = data.filter((car) =>
        car.name?.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (selectedCategory !== "All") {
      data = data.filter(
        (car) =>
          (car.type || "").toLowerCase() === selectedCategory.toLowerCase()
      );
    }

    // NOTE: assumes fuel type lives on car.fuel or car.fuelType.
    // Update this if your carsData uses a different field name.
    if (selectedFuel !== "All") {
      data = data.filter(
        (car) =>
          (car.fuel || car.fuelType || "").toLowerCase() ===
          selectedFuel.toLowerCase()
      );
    }

    if (selectedGear !== "All") {
      data = data.filter(
        (car) =>
          (car.transmission || "").toLowerCase() ===
          selectedGear.toLowerCase()
      );
    }

    if (priceRanges.length > 0) {
      data = data.filter((car) => {
        const price = car.price || 0;
        return priceRanges.some((key) => {
          const range = PRICE_RANGES.find((r) => r.key === key);
          return range ? price >= range.min && price <= range.max : false;
        });
      });
    }

    if (sortBy === "low") {
      data = [...data].sort((a, b) => (a.price || 0) - (b.price || 0));
    } else if (sortBy === "high") {
      data = [...data].sort((a, b) => (b.price || 0) - (a.price || 0));
    }

    return data;
  }, [cars, search, selectedCategory, selectedFuel, selectedGear, priceRanges, sortBy]);

  // ================= TOTAL PRICE =================

  const rentalDays = daysBetween(pickupDate, returnDate);
  const totalPrice = selectedCar ? selectedCar.price * rentalDays : 0;

  // ================= HANDLERS =================

  const handleRentNow = (car) => {
    setSelectedCar(car);
    navigate("/booking", {
      state: {
        car,
        price: car.price,
        selectedImage: car.image || car.images?.[0],
        pickupDate: pickupDate || undefined,
        returnDate: returnDate || undefined,
        pickupLocation,
        returnLocation,
      },
    });
  };

  const handleImageError = (e) => {
    if (e.target.src !== FALLBACK_CAR_IMAGE) {
      e.target.src = FALLBACK_CAR_IMAGE;
    }
  };

  const togglePriceRange = (key) => {
    setPriceRanges((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  };

  const clearAllFilters = () => {
    setSearch("");
    setSelectedCategory("All");
    setSelectedFuel("All");
    setSelectedGear("All");
    setPriceRanges([]);
  };

  return (
    <div className="bg-[#111315] min-h-screen text-white">
      <NavBar />

      <div className="max-w-[1700px] mx-auto px-5 py-6">
        {/* BACK BUTTON */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        {/* ================= TOP BOOKING BAR ================= */}
        <div className="bg-[#0f1011] border border-zinc-800 rounded-xl overflow-hidden">
          <div className="grid xl:grid-cols-6 md:grid-cols-3">
            {/* RENTAL INFO */}
            <div className="border-r border-zinc-800 p-5">
              <p className="text-xs uppercase text-gray-500 mb-3">
                Rental Information
              </p>

              <div className="flex items-center gap-2">
                <Calendar size={18} className="text-gray-400" />
                <div className="w-full">
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    aria-label="Pickup date"
                    className="bg-transparent outline-none text-sm font-medium w-full"
                  />
                  <input
                    type="date"
                    value={returnDate}
                    onChange={(e) => setReturnDate(e.target.value)}
                    aria-label="Return date"
                    className="bg-transparent outline-none text-xs text-gray-500 w-full mt-1"
                  />
                </div>
              </div>
            </div>

            {/* PICKUP */}
            <div className="border-r border-zinc-800 p-5">
              <p className="text-xs uppercase text-gray-500 mb-3">
                Pick Up & Drop Off
              </p>

              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-gray-400" />
                <div className="w-full">
                  <input
                    value={pickupLocation}
                    onChange={(e) => setPickupLocation(e.target.value)}
                    aria-label="Pickup location"
                    className="bg-transparent outline-none font-medium w-full"
                  />
                  <p className="text-gray-500 text-sm">Airport</p>
                </div>
              </div>
            </div>

            {/* RETURN */}
            <div className="border-r border-zinc-800 p-5">
              <p className="text-xs uppercase text-gray-500 mb-3">
                Return Station
              </p>

              <div className="flex items-center gap-3">
                <MapPin size={18} className="text-gray-400" />
                <div className="w-full">
                  <input
                    value={returnLocation}
                    onChange={(e) => setReturnLocation(e.target.value)}
                    aria-label="Return location"
                    className="bg-transparent outline-none font-medium w-full"
                  />
                  <p className="text-gray-500 text-sm">Downtown</p>
                </div>
              </div>
            </div>

            {/* VEHICLE */}
            <div className="border-r border-zinc-800 p-5">
              <p className="text-xs uppercase text-gray-500 mb-3">Vehicle</p>

              <div className="flex items-center gap-3">
                <Car size={18} className="text-gray-400" />
                <div>
                  <h3 className="font-medium">
                    {selectedCar ? selectedCar.name : "Choose"}
                  </h3>
                  <p className="text-gray-500 text-sm">Premium Cars</p>
                </div>
              </div>
            </div>

            {/* EXTRA PRODUCTS */}
            <div className="border-r border-zinc-800 p-5">
              <p className="text-xs uppercase text-gray-500 mb-3">
                Additional Products
              </p>

              <div className="flex items-center gap-3">
                <Package size={18} className="text-gray-400" />
                <div>
                  <h3 className="font-medium">Choose</h3>
                  <p className="text-gray-500 text-sm">Insurance</p>
                </div>
              </div>
            </div>

            {/* TOTAL */}
            <div className="bg-black p-5">
              <p className="text-xs uppercase text-gray-500 mb-3">Total</p>
              <h2 className="text-4xl font-bold">₹{totalPrice}</h2>
              <p className="text-gray-500 text-sm mt-1">
                {selectedCar ? `${rentalDays} day(s)` : "Total Amount"}
              </p>
            </div>
          </div>
        </div>

        {/* ================= CONTENT (SIDEBAR + GRID) ================= */}
        <div className="mt-8 grid lg:grid-cols-[280px_1fr] gap-8">
          {/* ================= LEFT FILTER SIDEBAR ================= */}
          <div className="bg-[#0f1011] border border-zinc-800 rounded-xl overflow-hidden h-fit">
            {/* HEADER */}
            <div className="flex items-center justify-between p-6 border-b border-zinc-800">
              <h2 className="text-3xl font-bold">Filter</h2>
              <button
                onClick={clearAllFilters}
                className="text-xs text-gray-500 hover:text-white duration-300"
              >
                CLEAR ALL
              </button>
            </div>

            {/* SEARCH */}
            <div className="p-6 border-b border-zinc-800">
              <div className="bg-[#18191b] border border-zinc-700 rounded-lg flex items-center px-4 py-3 gap-3">
                <Search size={18} className="text-gray-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search vehicle..."
                  aria-label="Search vehicle"
                  className="bg-transparent outline-none text-sm w-full"
                />
              </div>
            </div>

            {/* PRICE RANGE */}
            <div className="p-6 border-b border-zinc-800">
              <div className="flex justify-between items-center mb-5">
                <h3 className="font-semibold uppercase text-sm">
                  Price Range
                </h3>
                <span>⌃</span>
              </div>

              <div className="space-y-4">
                {PRICE_RANGES.map((range) => (
                  <label
                    key={range.key}
                    className="flex items-center gap-3 text-gray-300"
                  >
                    <input
                      type="checkbox"
                      checked={priceRanges.includes(range.key)}
                      onChange={() => togglePriceRange(range.key)}
                    />
                    {range.label}
                  </label>
                ))}
              </div>
            </div>

            {/* VEHICLE CATEGORY */}
            <div className="p-6 border-b border-zinc-800">
              <div className="flex justify-between mb-5">
                <h3 className="font-semibold uppercase text-sm">
                  Vehicle Category
                </h3>
                <span>⌃</span>
              </div>

              <div className="space-y-4">
                <button
                  onClick={() => setSelectedCategory("All")}
                  className="flex items-center justify-between w-full text-left"
                >
                  <span>🚘 All Cars</span>
                  {selectedCategory === "All" && "✓"}
                </button>

                <button
                  onClick={() => setSelectedCategory("SUV")}
                  className="flex items-center justify-between w-full text-left"
                >
                  <span>🚙 SUV</span>
                  {selectedCategory === "SUV" && "✓"}
                </button>

                <button
                  onClick={() => setSelectedCategory("Sedan")}
                  className="flex items-center justify-between w-full text-left"
                >
                  <span>🚗 Sedan</span>
                  {selectedCategory === "Sedan" && "✓"}
                </button>

                <button
                  onClick={() => setSelectedCategory("Luxury")}
                  className="flex items-center justify-between w-full text-left"
                >
                  <span>🏎 Luxury</span>
                  {selectedCategory === "Luxury" && "✓"}
                </button>
              </div>
            </div>

            {/* GEAR SHIFT */}
            <div className="p-6 border-b border-zinc-800">
              <div className="flex justify-between mb-5">
                <h3 className="font-semibold uppercase text-sm">
                  Gear Shift
                </h3>
                <span>⌃</span>
              </div>

              <select
                value={selectedGear}
                onChange={(e) => setSelectedGear(e.target.value)}
                className="w-full bg-[#18191b] border border-zinc-700 rounded-lg px-4 py-3 outline-none"
              >
                <option>All</option>
                <option>Automatic</option>
                <option>Manual</option>
              </select>
            </div>

            {/* FUEL TYPE */}
            <div className="p-6">
              <div className="flex justify-between mb-5">
                <h3 className="font-semibold uppercase text-sm">
                  Fuel Type
                </h3>
                <span>⌃</span>
              </div>

              <select
                value={selectedFuel}
                onChange={(e) => setSelectedFuel(e.target.value)}
                className="w-full bg-[#18191b] border border-zinc-700 rounded-lg px-4 py-3 outline-none"
              >
                <option>All</option>
                <option>Petrol</option>
                <option>Diesel</option>
                <option>Hybrid</option>
                <option>Electric</option>
              </select>
            </div>
          </div>

          {/* ================= RIGHT SIDE ================= */}
          <div>
            {/* HEADER */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 mb-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold">
                  Choose your vehicle
                </h1>
                <p className="text-gray-500 mt-2">
                  {filteredCars.length} Available
                </p>
              </div>

              {/* SORT */}
              <div>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-[#18191b] border border-zinc-700 px-5 py-3 rounded-lg outline-none"
                >
                  <option value="popular">Most Popular First</option>
                  <option value="low">Lowest Price</option>
                  <option value="high">Highest Price</option>
                </select>
              </div>
            </div>

            {/* VEHICLES GRID */}
            {loading ? (
              <div className="text-center text-2xl text-gray-400 py-24">
                Loading Cars...
              </div>
            ) : filteredCars.length === 0 ? (
              <div className="text-center py-24 border border-zinc-800 rounded-xl bg-[#0f1011]">
                <p className="text-2xl font-bold text-gray-300">
                  No vehicles match your filters
                </p>
                <p className="text-gray-500 mt-3">
                  Try clearing some filters or searching a different term.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-7">
                {filteredCars.map((car) => (
                  <div
                    key={car._id || car.id}
                    className="group rounded-2xl overflow-hidden border border-zinc-800 bg-gradient-to-b from-[#24272b] via-[#17191c] to-[#0f1113] hover:border-zinc-500 duration-500"
                  >
                    {/* TITLE */}
                    <div className="p-6">
                      <h2 className="text-3xl font-bold">{car.name}</h2>

                      <div className="flex gap-3 mt-4 flex-wrap">
                        <span className="bg-[#202224] border border-zinc-700 px-4 py-1 rounded-full text-xs">
                          {car.type || "SUV"}
                        </span>

                        <span className="bg-[#202224] border border-zinc-700 px-4 py-1 rounded-full text-xs">
                          EARLY BIRD SPECIAL
                        </span>
                      </div>
                    </div>

                    {/* IMAGE */}
                    <div className="relative h-[220px] overflow-hidden flex items-center justify-center">
                      <div className="absolute w-[320px] h-[120px] rounded-full bg-white/20 blur-[90px]" />

                      <img
                        src={car.image || car.images?.[0] || FALLBACK_CAR_IMAGE}
                        onError={handleImageError}
                        alt={car.name || "Car"}
                        className="relative z-10 max-h-[160px] object-contain group-hover:scale-105 duration-500"
                      />
                    </div>

                    {/* PRICE */}
                    <div className="px-6 pb-4">
                      <div className="flex items-end gap-2">
                        <h1 className="text-5xl font-bold">₹{car.price}</h1>
                        <span className="text-gray-400 mb-2">/ DAY</span>
                      </div>

                      <p className="text-gray-400 mt-2">
                        ₹{car.price * 7} Total Price
                      </p>
                    </div>

                    {/* FEATURES */}
                    <div className="px-6 pb-6 flex flex-wrap gap-3">
                      <div className="bg-[#1b1d1f] border border-zinc-700 rounded-full px-4 py-2 text-sm">
                        👤 {car.seats || 5}
                      </div>

                      <div className="bg-[#1b1d1f] border border-zinc-700 rounded-full px-4 py-2 text-sm">
                        🧳 {car.bags || 3}
                      </div>

                      <div className="bg-[#1b1d1f] border border-zinc-700 rounded-full px-4 py-2 text-sm">
                        ⚙ {car.transmission || "Automatic"}
                      </div>
                    </div>

                    {/* BUTTON */}
                    <div className="px-6 pb-6">
                      <button
                        onClick={() => handleRentNow(car)}
                        className="w-full bg-white text-black py-3 rounded-xl font-semibold hover:bg-zinc-200 duration-300"
                      >
                        Rent Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default CarList;