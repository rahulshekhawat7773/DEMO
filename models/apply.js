const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  contact: {
    type: String,
    required: true,
  },
  skills: {
    type: String,
    required: true,
  },
  experience: {
    type: String,
    required: true,
  },
  portfolio: {
    type: String,
    required: true,
  },
}, { timestamps: true });

module.exports = mongoose.model("Application", applicationSchema);