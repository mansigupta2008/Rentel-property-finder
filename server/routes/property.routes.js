const express = require("express");
const router = express.Router();

const {
  getProperties,
  getPropertyById,
  addProperty,
  updateProperty,
  deleteProperty,
} = require("../controllers/property.controller");

const { protect } = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware");
const upload = require("../middleware/upload.middleware");

// ===============================
// Public Routes
// ===============================

router.get("/", getProperties);

router.get("/:id", getPropertyById);

// ===============================
// Protected Routes
// ===============================

router.post(
  "/",
  protect,
  authorize("admin"),
  upload.single("image"),
  addProperty
);

router.put(
  "/:id",
  protect,
  authorize("admin"),
  upload.single("image"),
  updateProperty
);

router.delete(
  "/:id",
  protect,
  authorize("admin"),
  deleteProperty
);

module.exports = router;