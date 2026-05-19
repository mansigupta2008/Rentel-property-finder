const express = require("express");
const router = express.Router();

const {getUserProfile,updateUserProfile,changePassword} = require("../controllers/user.controller");

const authMiddleware = require("../middleware/auth.middleware");

router.get("/profile", authMiddleware, getUserProfile);
router.put("/profile", authMiddleware, updateUserProfile);
router.put("/change-password", authMiddleware, changePassword);

module.exports = router;