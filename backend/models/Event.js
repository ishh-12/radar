const mongoose = require("mongoose");

const eventSchema = new mongoose.Schema(
  {
    zone: {
      type: Number,
      required: [true, "Zone is required"],
      min: [1, "Zone must be at least 1"],
    },
    risk: {
      type: String,
      required: [true, "Risk is required"],
      enum: ["LOW", "MEDIUM", "HIGH"],
    },
    message: {
      type: String,
      required: [true, "Message is required"],
      trim: true,
    },
    timestamp: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Event", eventSchema); 