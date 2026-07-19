import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function PostVehicle() {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-6 bg-gray-100 min-h-screen">
        <Navbar />
        <h2 className="text-2xl font-bold mb-6">Post A Vehicle</h2>

        <form className="bg-white p-6 rounded shadow space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Vehicle Title*" className="border p-2 rounded w-full"/>
            <select className="border p-2 rounded w-full">
              <option>Select Brand*</option>
                <option>Maruti</option>
                <option>Hundai</option>
                <option>Toyota</option>
                <option>Ford</option>
                <option>Chevrolet</option>
                <option>Honda</option>
                <option>Volkswagen</option>
                <option>Renault</option>
                <option>Skoda</option>
                <option>Mahindra</option>
                <option>Tata</option>
                <option>BMW</option>
                <option>Mercedes</option>
                <option>Audi</option>
                <option>Jaguar</option>
                <option>Volvo</option>
                <option>Mini</option>
                <option>Range Rover</option>
                <option>Jeep</option>
                <option>Fiat</option>
                <option>SUV</option>
                <option>Nissan</option>
                <option>Isuzu</option>
                <option>Force</option>
                <option>Other</option>


            </select>
            <textarea placeholder="Vehicle Overview*" className="border p-2 rounded w-full md:col-span-2"></textarea>
            <input type="number" placeholder="Price Per Day(in rupees)*" className="border p-2 rounded w-full"/>
            <select className="border p-2 rounded w-full">
              <option>Select Fuel Type*</option>
                <option>Petrol</option>
                <option>Diesel</option>
                <option>Electric</option>
                <option>Hybrid</option>
            </select>
            <input type="number" placeholder="Model Year*" className="border p-2 rounded w-full"/>
            <input type="number" placeholder="Seating Capacity*" className="border p-2 rounded w-full"/>
          </div>
            
         <div className="grid grid-cols-3 gap-4">
            {/* Front view */}
       <label className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 cursor-pointer flex items-center justify-center">
       <input type="file" className="hidden" />
        <img
               src="" // placeholder car front
               alt="Front Car"
                className="object-cover w-full h-full"
          />
        </label>

       {/* Back view */}
         <label className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 cursor-pointer flex items-center justify-center">
        <input type="file" className="hidden" />
       <img
      src="" // placeholder car back
      alt="Back Car"
      className="object-cover w-full h-full"
    />
  </label>

  {/* Interior view */}
   <label className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 cursor-pointer flex items-center justify-center">
    <input type="file" className="hidden" />
    <img
      src=" " // placeholder car interior
      alt="Interior Car"
      className="object-cover w-full h-full"
    />
  </label>

  <label className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 cursor-pointer flex items-center justify-center">
    <input type="file" className="hidden" />
    <img
      src=" " // placeholder car interior
      alt="Driving License"
      className="object-cover w-full h-full"
     />
  </label>

  <label className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 cursor-pointer flex items-center justify-center">
    <input type="file" className="hidden" />
    <img
      src=" " // placeholder car interior
      alt="Aadhar Card(Both Sides)"
      className="object-cover w-full h-full"
       />
     </label>

      <label className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 cursor-pointer flex items-center justify-center">
    <input type="file" className="hidden" />
    <img
      src=" " 
      alt="RC Book"
      className="object-cover w-full h-full"
    />
     </label>

       <label className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 cursor-pointer flex items-center justify-center">
    <input type="file" className="hidden" />
    <img
      src=" " 
      alt="Insurance"
      className="object-cover w-full h-full"
    />
        </label>

        <label className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 cursor-pointer flex items-center justify-center">
    <input type="file" className="hidden" />
    <img
      src=" " 
      alt="Pollution Certificate"
      className="object-cover w-full h-full"
    />
  </label>

         <label className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 cursor-pointer flex items-center justify-center">
    <input type="file" className="hidden" />
    <img
      src=" " 
      alt=" Pan Card"
      className="object-cover w-full h-full"
    />
  </label>

  {/* Additional slots */}
      <label className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 cursor-pointer flex items-center justify-center">
       <input type="file" className="hidden" />
        <span className="text-gray-400">+</span>
      </label>

         <label className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 cursor-pointer flex items-center justify-center">
        <input type="file" className="hidden" />
        <span className="text-gray-400">+</span>
       </label>
       </div>
       <button type="submit" className="bg-blue-600 text-white p-2 rounded mt-4">Post Vehicle</button>
        </form>
      </div>
    </div>
  );
}
