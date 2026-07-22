const Review = require("../models/Review");
const Property = require("../models/Property");
const sendResponse = require("../utils/sendResponse");

// ===============================
// Add Review
// ===============================
const addReview = async (req, res) => {
  try {
    const { propertyId, rating, comment } = req.body;

    if (!propertyId || !rating || !comment) {
      return sendResponse(res, 400, false, "Please fill all fields");
    }

    // Check property exists
    const property = await Property.findById(propertyId);

    if (!property) {
      return sendResponse(res, 404, false, "Property not found");
    }

    // Check if already reviewed
    const existingReview = await Review.findOne({
      user: req.user._id,
      property: propertyId,
    });

    if (existingReview) {
      return sendResponse(
        res,
        400,
        false,
        "You have already reviewed this property"
      );
    }

    // Create review
    const review = await Review.create({
      property: propertyId,
      user: req.user._id,
      rating,
      comment,
    });

    return sendResponse(
      res,
      201,
      true,
      "Review added successfully",
      review
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// ===============================
// Get Reviews By Property
// ===============================
const getPropertyReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      property: req.params.propertyId,
    }).populate("user", "name");

    return sendResponse(
      res,
      200,
      true,
      "Reviews fetched successfully",
      reviews
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// ===============================
// Delete Review
// ===============================
const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return sendResponse(res, 404, false, "Review not found");
    }

    // User can delete only their own review
    if (review.user.toString() !== req.user._id.toString()) {
      return sendResponse(res, 403, false, "Access denied");
    }

    await review.deleteOne();

    return sendResponse(
      res,
      200,
      true,
      "Review deleted successfully"
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

module.exports = {
  addReview,
  getPropertyReviews,
  deleteReview,
};