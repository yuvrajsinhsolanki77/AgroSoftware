const mongoose = require("mongoose");

const khataSchema = new mongoose.Schema(
  {
    customerName: {
      type: String,
      required: true,
    },

    mobileNumber: {
      type: String,
    },

    remainingAmount: {
      type: Number,
      default: 0,
    },

    transactions: [
      {
        type: {
          type: String,
        },

        amount: {
          type: Number,
        },

        date: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("Khata", khataSchema);
