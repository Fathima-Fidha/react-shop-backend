const Product = require("../models/Product");

exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// ✅ NEW – only images
exports.getProductImages = async (req, res) => {
  try {
    const products = await Product.find({}, { images: 1, _id: 0 });

    const allImages = products.flatMap(p => p.images || []);

    res.json(allImages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
