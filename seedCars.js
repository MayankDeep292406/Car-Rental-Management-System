require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Car = require('../models/Car');

const seed = async () => {
  await connectDB();
  await Car.deleteMany({});
  const cars = [
    { make:'Toyota', model:'Innova', year:2019, plateNumber:'MH01AB1234', seats:7, fuelType:'Diesel', pricePerDay:2500, location:'Mumbai', images:[] },
    { make:'Hyundai', model:'Creta', year:2021, plateNumber:'MH02CD5678', seats:5, fuelType:'Petrol', pricePerDay:1800, location:'Pune', images:[] }
  ];
  await Car.insertMany(cars);
  console.log('Seeded cars');
  process.exit();
};

seed();
