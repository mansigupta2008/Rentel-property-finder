const Wishlist = require("../models/Wishlist");
const Property = require("../models/Property");
const sendResponse = require("../utils/sendResponse");

// ===============================
// Add Property to Wishlist
// ===============================
const addToWishlist = async (req, res) => {
  try {
    const { propertyId } = req.body;

    if (!propertyId) {
      return sendResponse(res, 400, false, "Property ID is required");
    }

    // Check if property exists
    const property = await Property.findById(propertyId);

    if (!property) {
      return sendResponse(res, 404, false, "Property not found");
    }

    // Check if already exists
    const existingWishlist = await Wishlist.findOne({
      user: req.user._id,
      property: propertyId,
    });

    if (existingWishlist) {
      return sendResponse(
        res,
        400,
        false,
        "Property already in wishlist"
      );
    }

    // Create wishlist
    const wishlist = await Wishlist.create({
      user: req.user._id,
      property: propertyId,
    });

    return sendResponse(
      res,
      201,
      true,
      "Property added to wishlist",
      wishlist
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// ===============================
// Get My Wishlist
// ===============================
const getMyWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.find({
      user: req.user._id,
    }).populate("property");

    return sendResponse(
      res,
      200,
      true,
      "Wishlist fetched successfully",
      wishlist
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// ===============================
// Remove Property from Wishlist
// ===============================
const removeFromWishlist = async (req, res) => {
  try {
    const wishlist = await Wishlist.findById(req.params.id);

    if (!wishlist) {
      return sendResponse(res, 404, false, "Wishlist item not found");
    }

    // Only owner can remove
    if (wishlist.user.toString() !== req.user._id.toString()) {
      return sendResponse(res, 403, false, "Access denied");
    }

    await wishlist.deleteOne();

    return sendResponse(
      res,
      200,
      true,
      "Property removed from wishlist"
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

module.exports = {
  addToWishlist,
  getMyWishlist,
  removeFromWishlist,
};