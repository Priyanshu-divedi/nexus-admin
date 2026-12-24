const mongoose = require("mongoose");
const { toJSONOptions } = require("../utils/jsonTransform");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: [120, "Product name is too long"],
    },

    category: {
      type: String,
      trim: true,
      default: "General",
    },

    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },

    stock: {
      type: Number,
      default: 0,
      min: [0, "Stock cannot be negative"],
      validate: {
        validator: Number.isInteger,
        message: "Stock must be a whole number",
      },
    },
  },
  { timestamps: true, toJSON: toJSONOptions }
);

module.exports = mongoose.model("Product", productSchema);
