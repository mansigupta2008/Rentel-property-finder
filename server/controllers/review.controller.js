const Review = require("../models/Review");
const Property = require("../models/Property");

const updatePropertyRating = async (propertyId) => {
  const reviews = await Review.find({ property: propertyId });

  if (reviews.length === 0) {
    await Property.findByIdAndUpdate(propertyId, {
      rating: 0,
      numReviews: 0,
    });
    return;
  }

  const avg =
    reviews.reduce((acc, item) => acc + item.rating, 0) /
    reviews.length;

  await Property.findByIdAndUpdate(propertyId, {
    rating: avg,
    numReviews: reviews.length,
  });
};

const addReview = async (req, res) => {
  try {
    const { propertyId, rating, comment } = req.body;

    if (!propertyId || !rating) {
      return res.status(400).json({
        success: false,
        message: "Property and rating required",
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5",
      });
    }

    const property = await Property.findById(propertyId);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    const alreadyReviewed = await Review.findOne({
      user: req.user._id,
      property: propertyId,
    });

    if (alreadyReviewed) {
      return res.status(400).json({
        success: false,
        message: "Already reviewed",
      });
    }

    const review = await Review.create({
      user: req.user._id,
      property: propertyId,
      rating,
      comment,
    });

    await updatePropertyRating(propertyId);

    return res.status(201).json({
      success: true,
      message: "Review added successfully",
      data: review,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getReviews = async (req, res) => {
  try {
    const { propertyId } = req.params;

    const reviews = await Review.find({
      property: propertyId,
    }).populate("user", "name");

    return res.status(200).json({
      success: true,
      count: reviews.length,
      data: reviews,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.reviewId);

    if (!review) {
      return res.status(404).json({
        success: false,
        message: "Review not found",
      });
    }

    if (review.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    const propertyId = review.property;

    await review.deleteOne();

    await updatePropertyRating(propertyId);

    return res.status(200).json({
      success: true,
      message: "Review deleted successfully",
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  addReview,
  getReviews,
  deleteReview,
};