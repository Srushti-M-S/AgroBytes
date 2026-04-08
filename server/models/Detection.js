const mongoose = require("mongoose");

const detectionSchema = new mongoose.Schema({
  crop: String,
  disease: String,
  confidence: Number,
  advice: String,
  image: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Detection", detectionSchema);