const express = require("express");
const router = express.Router();

const {
  createBooking,
  getMyBookings,
  getAllBookings,
  updateBookingStatus,
  cancelBooking,
} = require("../controllers/booking.controller");

const { protect } = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

// ===============================
// User Routes
// ===============================

router.post("/", protect, createBooking);

router.get("/", protect, getMyBookings);

router.delete("/:id", protect, cancelBooking);

// ===============================
// Admin Routes
// ===============================

router.get(
  "/admin",
  protect,
  authorize("admin"),
  getAllBookings
);

router.put(
  "/admin/:id",
  protect,
  authorize("admin"),
  updateBookingStatus
);

module.exports = router;