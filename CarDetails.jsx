// src/pages/CarDetails.jsx
import React from "react";
import NavBar from "../Components/NavBar/Navbar";
import Footer from "../Components/Footer/Footer";

function CarDetails() {
  return (
    <div className="flex flex-col min-h-screen">
      <NavBar />

      <section className="bg-gray-900 text-white text-center py-16 mt-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Car Details</h1>
        <p className="text-lg text-gray-300">
          Here you can see the details of the selected car.
        </p>
      </section>

      <section className="container mx-auto px-6 py-16 flex-1">
        <div className="bg-white rounded-xl shadow-md p-6 max-w-2xl mx-auto">
          <img
            src="https://via.placeholder.com/600x300"
            alt="Car"
            className="w-full h-64 object-cover rounded-lg mb-6"
          />
          <h2 className="text-2xl font-bold mb-2">Toyota Corolla</h2>
          <p className="text-gray-600">Model: 2022</p>
          <p className="text-gray-600">Type: Sedan</p>
          <p className="text-gray-700 mt-4">
            This car is equipped with modern features, spacious interiors, and
            excellent fuel efficiency. Perfect for both city and highway drives.
          </p>
          <button className="mt-6 w-full bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition">
            Book Now
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default CarDetails;
