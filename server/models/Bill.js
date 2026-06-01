const mongoose = require("mongoose");

const billSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
    },

    customerAddress: {
      type: String,
      default: "",
    },

    paymentType: {
      type: String,
      required: true,
    },

    items: [
      {
        productName: String,
        quantity: Number,
        price: Number,
        total: Number,
      },
    ],

    grandTotal: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Bill", billSchema);
