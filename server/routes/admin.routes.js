const express = require("express");
const router = express.Router();

const {
  getDashboard,
  getAllUsers,
  deleteUser,
  getAllProperties,
  deleteProperty,
  getAllBookings,
  updateBookingStatus,
  getAllReviews,
  deleteReview,
} = require("../controllers/admin.controller");

const { protect } = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");

// Protect all admin routes
router.use(protect);
router.use(authorize("admin"));

// Dashboard
router.get("/dashboard", getDashboard);

// Users
router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);

// Properties
router.get("/properties", getAllProperties);
router.delete("/properties/:id", deleteProperty);

// Bookings
router.get("/bookings", getAllBookings);
router.put("/bookings/:id", updateBookingStatus);

// Reviews
router.get("/reviews", getAllReviews);
router.delete("/reviews/:id", deleteReview);

module.exports = router;