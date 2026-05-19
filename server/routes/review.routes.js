const express = require("express");
const router = express.Router();

const {
  addReview,
  getReviews,
  deleteReview
} = require("../controllers/review.controller");
const protect = require("../middleware/auth.middleware");


router.post("/", protect, addReview);

router.get("/property/:propertyId", getReviews);

router.delete("/:reviewId", protect, deleteReview);

module.exports = router;