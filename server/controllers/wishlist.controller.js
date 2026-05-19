const Wishlist = require("../models/Wishlist");
const Property = require("../models/Property");

const addToWishlist = async (req, res) => {
  try {
    const { propertyId } = req.body;

    // validation
    if (!propertyId) {
      return res.status(400).json({
        success: false,
        message: "Property ID required",
      });
    }

    // check property exists
    const property = await Property.findById(propertyId);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    // check already exists
    const existing = await Wishlist.findOne({
      user: req.user._id,
      property: propertyId,
    });

    if (existing) {
      return res.status(200).json({
        success: true,
        message: "Already in wishlist",
        data: existing,
      });
    }

    // create wishlist
    const item = await Wishlist.create({
      user: req.user._id,
      property: propertyId,
    });

    return res.status(201).json({
      success: true,
      message: "Added to wishlist",
      data: item,
    });
  } catch (error) {
    console.error("Wishlist Add Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getWishlist = async (req, res) => {
  try {
    const items = await Wishlist.find({
      user: req.user._id,
    })
      .populate("property", "title price location image")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: items.length,
      data: items,
    });
  } catch (error) {
    console.error("Wishlist Fetch Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const removeFromWishlist = async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Wishlist.findOneAndDelete({
      _id: id,
      user: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Item not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Removed from wishlist",
    });
  } catch (error) {
    console.error("Wishlist Remove Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  addToWishlist,
  getWishlist,
  removeFromWishlist,
};