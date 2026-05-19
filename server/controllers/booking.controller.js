const Property = require("../models/Property");
const Booking = require("../models/Booking");

// CREATE BOOKING
const createBooking = async (req, res) => {
  try {
    const { propertyId, startDate, endDate } = req.body;

    if (!req.user?._id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    if (!propertyId || !startDate || !endDate) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const property = await Property.findById(propertyId);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    const start = new Date(startDate);
    const end = new Date(endDate);

    if (isNaN(start) || isNaN(end)) {
      return res.status(400).json({
        success: false,
        message: "Invalid date format",
      });
    }

    if (end <= start) {
      return res.status(400).json({
        success: false,
        message: "End date must be after start date",
      });
    }

    const existingBooking = await Booking.findOne({
      property: propertyId,
      status: { $ne: "cancelled" },
      startDate: { $lt: end },
      endDate: { $gt: start },
    });

    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: "Property already booked",
      });
    }

    const startUTC = new Date(start);
    const endUTC = new Date(end);

    startUTC.setHours(0, 0, 0, 0);
    endUTC.setHours(0, 0, 0, 0);

    const days = Math.ceil(
      (endUTC - startUTC) / (1000 * 60 * 60 * 24)
    );

    if (days <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking duration",
      });
    }

    const totalPrice = days * property.price;

    const booking = await Booking.create({
      user: req.user._id,
      property: propertyId,
      startDate: startUTC,
      endDate: endUTC,
      totalPrice,
      status: "pending",
    });

    const populated = await booking.populate(
      "property",
      "title price location"
    );

    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: populated,
    });

  } catch (error) {
    console.log("CREATE BOOKING ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// GET BOOKINGS (IMPORTANT FIXED)
const getBookings = async (req, res) => {
  try {
    if (!req.user?._id) {
      return res.status(401).json({
        success: false,
        message: "Unauthorized",
      });
    }

    const bookings = await Booking.find({ user: req.user._id })
      .populate("property", "title price location")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      data: bookings,
    });

  } catch (error) {
    console.log("GET BOOKINGS ERROR:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

// CANCEL BOOKING
const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking not found",
      });
    }

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    booking.status = "cancelled";
    await booking.save();

    return res.status(200).json({
      success: true,
      message: "Booking cancelled",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  createBooking,
  getBookings,
  deleteBooking,
};