const express = require("express");
const router = express.Router();

const {
  addToWishlist,
  getMyWishlist,
  removeFromWishlist,
} = require("../controllers/wishlist.controller");

const { protect } = require("../middleware/auth.middleware");

// ===============================
// Wishlist Routes
// ===============================

router.post("/", protect, addToWishlist);

router.get("/", protect, getMyWishlist);

router.delete("/:id", protect, removeFromWishlist);

module.exports = router;