const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number, required: true },
    category: { type: String, required: true },
    image: { type: String, required: true },
    countInStock: { type: Number, required: true, default: 10 },
    rating: { type: Number, default: 4.8 },
    numReviews: { type: Number, default: 12 },
    isFeatured: { type: Boolean, default: false },
    tags: [{ type: String }]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Product', productSchema);
