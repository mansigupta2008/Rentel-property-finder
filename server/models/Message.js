const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    receiver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    property: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Property",
      required: true,
    },

    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: [1000, "Message too long"], // ✅ added
    },
  },
  { timestamps: true }
);

messageSchema.index({ sender: 1, receiver: 1, property: 1 });
messageSchema.index({ receiver: 1 }); // inbox optimization

module.exports = mongoose.model("Message", messageSchema);