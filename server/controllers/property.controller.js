const Property = require("../models/Property");
const sendResponse = require("../utils/sendResponse");

// ===============================
// Add Property
// ===============================
const addProperty = async (req, res) => {
  try {
    const {
      title,
      description,
      price,
      location,
      propertyType,
      bedrooms,
      bathrooms,
    } = req.body;

    if (!title || !description || !price || !location || !propertyType) {
      return sendResponse(
        res,
        400,
        false,
        "Please fill all required fields"
      );
    }

    const property = await Property.create({
      title,
      description,
      price: Number(price),
      location,
      image: req.file
        ? req.file.path
        : "https://placehold.co/400x300/png?text=No+Image",
      propertyType,
      bedrooms: bedrooms || 1,
      bathrooms: bathrooms || 1,
      owner: req.user._id,
    });

    return sendResponse(
      res,
      201,
      true,
      "Property added successfully",
      property
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// ===============================
// Get All Properties
// ===============================
const getProperties = async (req, res) => {
  try {
    const properties = await Property.find().populate("owner", "name email");

    return sendResponse(
      res,
      200,
      true,
      "Properties fetched successfully",
      properties
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// ===============================
// Get Property By ID
// ===============================
const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate(
      "owner",
      "name email"
    );

    if (!property) {
      return sendResponse(res, 404, false, "Property not found");
    }

    return sendResponse(
      res,
      200,
      true,
      "Property fetched successfully",
      property
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// ===============================
// Update Property
// ===============================
const updateProperty = async (req, res) => {
  try {
    let property = await Property.findById(req.params.id);

    if (!property) {
      return sendResponse(res, 404, false, "Property not found");
    }

    if (
      property.owner.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return sendResponse(res, 403, false, "Unauthorized");
    }

    const updatedData = {
      ...req.body,
    };

    if (req.file) {
      updatedData.image = req.file.path;
    }

    property = await Property.findByIdAndUpdate(
      req.params.id,
      updatedData,
      {
        new: true,
        runValidators: true,
      }
    );

    return sendResponse(
      res,
      200,
      true,
      "Property updated successfully",
      property
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

// ===============================
// Delete Property
// ===============================
const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return sendResponse(res, 404, false, "Property not found");
    }

    if (
      property.owner.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return sendResponse(res, 403, false, "Unauthorized");
    }

    await property.deleteOne();

    return sendResponse(
      res,
      200,
      true,
      "Property deleted successfully"
    );
  } catch (error) {
    return sendResponse(res, 500, false, error.message);
  }
};

module.exports = {
  addProperty,
  getProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
};