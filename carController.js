const Car = require("../models/Car");

/* =========================
   🚗 CREATE CAR (Admin)
========================= */
exports.createCar = async (req, res) => {
  try {
    const car = await Car.create(req.body);
    res.status(201).json(car);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/* =========================
   🚗 GET ALL CARS (ADVANCED)
========================= */
exports.getCars = async (req, res) => {
  try {
    let query = {};

    // 🔍 Search (name, brand, city)
    if (req.query.search) {
      query.$or = [
        { name: { $regex: req.query.search, $options: "i" } },
        { brand: { $regex: req.query.search, $options: "i" } },
        { city: { $regex: req.query.search, $options: "i" } },
      ];
    }

    // 🎯 Filters
    if (req.query.type) query.type = req.query.type;
    if (req.query.fuel) query.fuel = req.query.fuel;
    if (req.query.city) query.city = req.query.city;

    // 💰 Price filter
    if (req.query.minPrice || req.query.maxPrice) {
      query.price = {};
      if (req.query.minPrice) query.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) query.price.$lte = Number(req.query.maxPrice);
    }

    // ✅ Availability
    if (req.query.isAvailable !== undefined) {
      query.isAvailable = req.query.isAvailable === "true";
    }

    // 📄 Pagination
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 8;
    const skip = (page - 1) * limit;

    // 🔃 Sorting
    let sort = {};
    if (req.query.sort) {
      const sortField = req.query.sort;
      sort[sortField] = req.query.order === "desc" ? -1 : 1;
    } else {
      sort.createdAt = -1;
    }

    const cars = await Car.find(query)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    const total = await Car.countDocuments(query);

    res.json({
      total,
      page,
      pages: Math.ceil(total / limit),
      cars,
    });

  } catch (err) {
    res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};

/* =========================
   🚗 GET SINGLE CAR
========================= */
exports.getCar = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);

    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }

    res.json(car);
  } catch (err) {
    res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};

/* =========================
   🚗 UPDATE CAR (Admin)
========================= */
exports.updateCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }

    res.json(car);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/* =========================
   🚗 DELETE CAR (Admin)
========================= */
exports.deleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);

    if (!car) {
      return res.status(404).json({ message: "Car not found" });
    }

    res.json({ message: "Car deleted successfully ✅" });
  } catch (err) {
    res.status(500).json({
      message: "Server error",
      error: err.message,
    });
  }
};