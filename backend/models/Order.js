const mongoose = require("mongoose");

const itemSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Item name is required"], trim: true },
    qty: {
      type: Number,
      required: true,
      min: [1, "Quantity must be at least 1"],
      validate: { validator: Number.isInteger, message: "Quantity must be a whole number" },
    },
    price: { type: Number, required: true, min: [0, "Price cannot be negative"] },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    // 1042 shows up as "#ORD-1042"
    orderNumber: { type: Number, required: true, unique: true },

    customer: { type: String, required: [true, "Customer name is required"], trim: true },

    email: {
      type: String,
      required: [true, "Customer email is required"],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Enter a valid email"],
    },

    date: { type: Date, default: Date.now },

    status: {
      type: String,
      enum: ["Pending", "Shipped", "Delivered", "Cancelled"],
      default: "Pending",
    },

    payment: { type: String, trim: true, default: "UPI" },

    items: {
      type: [itemSchema],
      validate: { validator: (v) => v.length > 0, message: "An order needs at least one item" },
    },
  },
  {
    timestamps: true,
    toJSON: {
      versionKey: false,
      transform: (doc, ret) => {
        ret.id = `#ORD-${ret.orderNumber}`;
        ret.date = new Date(ret.date).toISOString().slice(0, 10);
        delete ret._id;
        delete ret.orderNumber;
        return ret;
      },
    },
  }
);

module.exports = mongoose.model("Order", orderSchema);
