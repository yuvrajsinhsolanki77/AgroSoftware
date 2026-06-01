const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
    },

    password: {
      type: String,
      required: true,
    },

    // SHOP DETAILS

    shopName: {
      type: String,
      required: true,
    },

    shopAddress: {
      type: String,
      default: "",
    },

    shopMobile: {
      type: String,
      default: "",
    },
  },

  {
    timestamps: true,
  },
);

module.exports = mongoose.model("User", userSchema);
