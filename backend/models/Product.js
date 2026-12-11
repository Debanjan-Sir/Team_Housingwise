// backend/models/Product.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    sellingPrice: { type: Number, required: true },
    originalPrice: { type: Number },
    condition: {
      type: String,
      enum: ['New', 'Like New', 'Good', 'Fair'],
      required: true,
    },
    images: [{ type: String }], // URLs
    seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    status: {
      type: String,
      enum: ['AVAILABLE', 'RESERVED', 'SOLD'],
      default: 'AVAILABLE',
    },
    location: { type: String }, // e.g., Hostel, Academic Block
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);

