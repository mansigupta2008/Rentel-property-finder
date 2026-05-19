const express = require("express");
const router = express.Router();

const {
  createMessage,
  getMyMessages,
  getAllMessages
} = require("../controllers/message.controller");

const roleMiddleware = require("../middleware/role.middleware");
const protect = require("../middleware/auth.middleware");

router.post("/", protect, createMessage);

router.get("/my", protect, getMyMessages);

router.get("/", protect, roleMiddleware("admin"), getAllMessages);

module.exports = router;