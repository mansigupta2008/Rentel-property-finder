const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");
const cloudinary = require("../config/cloudinary");

// Cloudinary Storage
const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "rental-properties",
    allowed_formats: ["jpg", "jpeg", "png"],
  },
});

// Upload Middleware
const upload = multer({
  storage,
});

module.exports = upload;