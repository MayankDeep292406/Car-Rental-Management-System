import React, { useEffect, useState } from "react";
import { getCars, addCar } from "../api/carAPI";
import CarCard from "../components/CarCard";

function AdminPanel() {
  const [cars, setCars] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newCar, setNewCar] = useState({ name: "", image: null });

  useEffect(() => {
    getCars().then((res) => setCars(res.data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("name", newCar.name);
    formData.append("image", newCar.image);
    const res = await addCar(formData);
    setCars([...cars, res.data]);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Admin Panel</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-indigo-600 text-white px-4 py-2 rounded-lg"
        >
          ADD CAR
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 mt-4 rounded-lg shadow-md flex flex-col gap-3 w-80"
        >
          <input
            type="text"
            placeholder="Car Name"
            className="border p-2 rounded"
            onChange={(e) => setNewCar({ ...newCar, name: e.target.value })}
            required
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setNewCar({ ...newCar, image: e.target.files[0] })}
            required
          />
          <button className="bg-blue-600 text-white py-2 rounded">Submit</button>
        </form>
      )}

      <div className="grid grid-cols-4 gap-6 mt-6">
        {cars.map((car) => (
          <CarCard key={car._id} car={car} />
        ))}
      </div>
    </div>
  );
}

export default AdminPanel;
