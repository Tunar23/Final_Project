const { default: mongoose } = require("mongoose");

const CarInfoSchema = mongoose.Schema(
  {
    categoryId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "CarCategory",
      required: true,
    },
    brand: {
      type: String,
      required: true,
    },
    model: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    about: {
      type: String,
      required: true,
    },
    specs: [
      {
        year: {
          type: Number,
          required: true,
        },
        engine: {
          type: String,
          required: true,
        },
        fuel: {
          type: String,
          required: true,
        },
        transmission: {
          type: String,
          required: true,
        },
        mileage: {
          type: Number,
          required: true,
        },
        seat: {
          type: Number,
          required: true,
        },
        color: {
          type: String,
          required: true,
        },
      },
    ],
    dailyPrice: {
      type: String,
      required: true,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isDelete: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

module.exports = CarInfoSchema;
