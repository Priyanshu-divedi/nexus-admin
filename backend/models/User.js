const mongoose = require("mongoose");
const { toJSONOptions } = require("../utils/jsonTransform");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      maxlength: [80, "Name is too long"],
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, "Enter a valid email"],
    },

    // Never returned by default. Login asks for it on purpose with .select("+password")
    password: {
      type: String,
      required: true,
      select: false,
    },

    // Same words the frontend shows
    role: {
      type: String,
      enum: ["Admin", "Editor", "User"],
      default: "User",
    },

    status: {
      type: String,
      enum: ["Active", "Inactive"],
      default: "Active",
    },
  },
  { timestamps: true, toJSON: toJSONOptions }
);

module.exports = mongoose.model("User", userSchema);
