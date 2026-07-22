const express = require("express");
const router = express.Router();

const {
  addReview,
  getPropertyReviews,
  deleteReview,
} = require("../controllers/review.controller");

const { protect } = require("../middleware/auth.middleware");

// ===============================
// Public Routes
// ===============================

router.get("/property/:propertyId", getPropertyReviews);

// ===============================
// Protected Routes
// ===============================

router.post("/", protect, addReview);

router.delete("/:id", protect, deleteReview);

module.exports = router;