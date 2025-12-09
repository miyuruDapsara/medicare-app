const mongoose = require("mongoose");

const MedicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    batchNumber: { type: String},
    expiryDate: { type: Date, required: true },
    price: { type: Number, required: true },
    stock: { type: Number, required: true },
    lowStockAlert: { type: Number, default: 10 },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Medicine", MedicineSchema);
