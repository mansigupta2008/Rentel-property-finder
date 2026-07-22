const express = require("express");

const router = express.Router();


const {
  getUserProfile,
  updateUserProfile,
  changePassword
} = require("../controllers/user.controller");


const { protect } = require("../middleware/auth.middleware");



// Get Profile
router.get(
  "/profile",
  protect,
  getUserProfile
);



// Update Profile
router.put(
  "/profile",
  protect,
  updateUserProfile
);



// Change Password
router.put(
  "/change-password",
  protect,
  changePassword
);



module.exports = router;
