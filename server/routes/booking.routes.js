const express = require("express");
const router = express.Router();

const {
  createBooking,
  getBookings,
  deleteBooking
} = require("../controllers/booking.controller");

const protect = require("../middleware/auth.middleware");



router.post("/",protect , createBooking);

router.get("/", protect, getBookings);

router.delete("/:id", protect, deleteBooking);

module.exports = router;