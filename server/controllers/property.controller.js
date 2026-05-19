const Property = require("../models/Property");
const mongoose = require("mongoose");


const addProperty = async (req, res) => {
  try {
    const { title, description, price, location, image, type } = req.body;

   
    if (!title || !price || !location) {
      return res.status(400).json({
        success: false,
        message: "Please provide title, price, and location",
      });
    }

    const property = await Property.create({
      title,
      description,
      price: Number(price),
      location,
      image: image || "https://via.placeholder.com/400x300?text=No+Image",
      type: type || "Apartment",
      owner: req.user._id, 
    });

    res.status(201).json({
      success: true,
      message: "Listing created successfully",
      data: property,
    });
  } catch (error) {
    console.error("Add Property Error:", error);
    res.status(500).json({ success: false, message: "Server Error: Could not create listing" });
  }
};


const getProperties = async (req, res) => {
  try {
    const { search, location, minPrice, maxPrice, type, page = 1, limit = 10 } = req.query;

    const query = {};


    if (search) {
      query.$or = [
        { title: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }


    if (location) {
      query.location = { $regex: location, $options: "i" };
    }


    if (type) {
      query.type = type;
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const skip = (Number(page) - 1) * Number(limit);

    const properties = await Property.find(query)
      .populate("owner", "name email avatar")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Property.countDocuments(query);

    res.status(200).json({
      success: true,
      count: properties.length,
      total,
      currentPage: Number(page),
      totalPages: Math.ceil(total / limit),
      data: properties,
    });
  } catch (error) {
    console.error("Get Properties Error:", error);
    res.status(500).json({ success: false, message: "Server Error: Could not fetch listings" });
  }
};


const getPropertyById = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id)
      .populate("owner", "name email avatar");

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    res.status(200).json({
      success: true,
      data: property,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch property",
    });
  }
};

const updateProperty = async (req, res) => {
  try {
    let property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({
        success: false,
        message: "Property not found",
      });
    }

    const isOwner =
      property.owner.toString() === req.user._id.toString();

    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "Unauthorized",
      });
    }

    property = await Property.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    res.status(200).json({
      success: true,
      data: property,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Update failed",
    });
  }
};


const deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);

    if (!property) {
      return res.status(404).json({ success: false, message: "Listing not found" });
    }

    if (property.owner.toString() !== req.user._id.toString() && req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    await property.deleteOne();
    res.status(200).json({ success: true, message: "Listing removed" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Delete failed" });
  }
};

module.exports = {
  addProperty,
  getProperties,
  getPropertyById,
  updateProperty,
  deleteProperty,
};