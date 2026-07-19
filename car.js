import mongoose from "mongoose";

const carSchema = new mongoose.Schema({
  name: String,
  price: Number,
  image: String,
  city: String
});

export default mongoose.model("Car", carSchema);