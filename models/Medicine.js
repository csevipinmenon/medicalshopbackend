const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Medicine name is required"], trim: true },
    description: { type: String, required: [true, "Description is required"] },
    category: {
      type: String,
      required: true,
      enum: [
        "Pain Relief",
        "Antibiotics",
        "Vitamins & Supplements",
        "Cold & Flu",
        "Digestive Health",
        "Skin Care",
        "First Aid",
        "Baby Care",
        "Diabetes Care",
        "Other",
      ],
      default: "Other",
    },
    manufacturer: { type: String, default: "" },
    price: { type: Number, required: [true, "Price is required"], min: 0 },
    stock: { type: Number, required: [true, "Stock is required"], min: 0, default: 0 },
    image: { type: String, default: "" }, // URL to medicine image
    requiresPrescription: { type: Boolean, default: false },
    expiryDate: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Medicine", medicineSchema);
