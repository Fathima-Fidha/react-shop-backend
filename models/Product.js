const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  title: String,
  price: Number,
  description: String,
  images: [String],
  category: String
});

module.exports = mongoose.model("Product", productSchema);
