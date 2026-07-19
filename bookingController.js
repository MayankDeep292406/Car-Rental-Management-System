const Booking = require('../models/Booking');
const Car = require('../models/Car');

exports.createBooking = async (req,res) => {
  try {
    const { carId, startDate, endDate } = req.body;
    // Basic availability check: ensure car not booked overlapping
    const overlapping = await Booking.findOne({
      car: carId,
      status: { $in: ['pending','confirmed'] },
      $or: [
        { startDate: { $lte: new Date(endDate) }, endDate: { $gte: new Date(startDate) } }
      ]
    });
    if (overlapping) return res.status(400).json({ message: 'Car not available for selected dates' });
    const car = await Car.findById(carId);
    const days = Math.ceil((new Date(endDate) - new Date(startDate)) / (1000*60*60*24)) || 1;
    const totalPrice = days * car.pricePerDay;
    const booking = await Booking.create({
      user: req.user._id,
      car: carId,
      startDate, endDate, totalPrice, status: 'pending'
    });
    res.json(booking);
  } catch(err){ res.status(500).json({ message: err.message }); }
};

exports.getUserBookings = async (req,res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id }).populate('car');
    res.json(bookings);
  } catch(err){ res.status(500).json({ message: err.message }); }
};

exports.getAllBookings = async (req,res) => {
  try {
    const bookings = await Booking.find().populate('car').populate('user','name email');
    res.json(bookings);
  } catch(err){ res.status(500).json({ message: err.message }); }
};

exports.updateBookingStatus = async (req,res) => {
  try {
    const booking = await Booking.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(booking);
  } catch(err){ res.status(500).json({ message: err.message }); }
};
