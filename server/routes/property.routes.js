const express = require("express");
const router = express.Router();


const {
  addProperty,
  getProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
} = require("../controllers/property.controller");

const protect = require("../middleware/auth.middleware");
const authorize = require("../middleware/role.middleware"); // Added from previous fix

router.get("/", getProperties);
router.get("/:id", getPropertyById);

router.post("/", protect, addProperty);


router.put("/:id", protect, updateProperty); 

router.delete("/:id", protect, deleteProperty);

module.exports = router;