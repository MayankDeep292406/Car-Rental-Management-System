const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

/* ==========================
   Middleware
========================== */

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

/* ==========================
   Import Routes
========================== */

const adminRoutes = require("./routes/adminRoutes");
const userRoutes = require("./routes/userRoutes");

/* ==========================
   API Routes
========================== */

app.use("/api/admin", adminRoutes);

app.use("/api/users", userRoutes);

/* ==========================
   Home Route
========================== */

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 MERN Authentication API Running Successfully",
  });
});

/* ==========================
   404 Route
========================== */

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found",
  });
});

/* ==========================
   Global Error Handler
========================== */

app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
  });
});

/* ==========================
   MongoDB Connection
========================== */

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB Connected");

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`🚀 Server Running on Port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ MongoDB Connection Failed");
    console.error(err.message);
  });