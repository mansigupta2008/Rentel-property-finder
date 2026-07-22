const Booking = require("../models/Booking");
const Property = require("../models/Property");
const sendResponse = require("../utils/sendResponse");

// ===============================
// Create Booking
// ===============================
const createBooking = async (req, res) => {
  try {
    const { propertyId, startDate, endDate } = req.body;

    if (!propertyId || !startDate || !endDate) {
      return sendResponse(res, 400, false, "Please fill all fields");
    }

    // Check property
    const property = await Property.findById(propertyId);

    if (!property) {
      return sendResponse(res, 404, false, "Property not found");
    }

    // Calculate booking days
    const start = new Date(startDate);
    const end = new Date(endDate);

    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));

    if (days <= 0) {
      return sendResponse(
        res,
        400,
        false,
        "End date must be after start date"
      );
    }

    const totalPrice = days * property.price;

    // Create booking
    const booking = await Booking.create({
      user: req.user._id,
      property: propertyId,
      startDate,
      endDate,
      totalPrice,
    });

    return sendResponse(
      res,
      201,
      true,
      "Booking created successfully",
      booking
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// ===============================
// Get My Bookings
// ===============================
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({
      user: req.user._id,
    }).populate("property");

    return sendResponse(
      res,
      200,
      true,
      "Bookings fetched successfully",
      bookings
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// ===============================
// Get All Bookings (Admin)
// ===============================
const getAllBookings = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("user", "name email")
      .populate("property", "title location price");

    return sendResponse(
      res,
      200,
      true,
      "All bookings fetched successfully",
      bookings
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// ===============================
// Update Booking Status (Admin)
// ===============================
const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return sendResponse(res, 404, false, "Booking not found");
    }

    if (status) {
      booking.status = status;
    }

    await booking.save();

    return sendResponse(
      res,
      200,
      true,
      "Booking updated successfully",
      booking
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// ===============================
// Cancel Booking
// ===============================
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return sendResponse(res, 404, false, "Booking not found");
    }

    // Only booking owner can cancel
    if (booking.user.toString() !== req.user._id.toString()) {
      return sendResponse(res, 403, false, "Access denied");
    }

    await booking.deleteOne();

    return sendResponse(
      res,
      200,
      true,
      "Booking cancelled successfully"
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus,
  cancelBooking,
};