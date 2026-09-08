const mongoose = require("mongoose");

const elderSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    age: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

const Elder = mongoose.model("Elder", elderSchema);

module.exports = Elder;