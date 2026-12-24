const Product = require("../models/Product");
const httpError = require("../utils/httpError");
const pick = require("../utils/pick");

const FIELDS = ["name", "category", "price", "stock"];

// GET /api/products
const getProducts = async (req, res) => {
  const products = await Product.find().sort({ createdAt: -1 });
  res.json({ success: true, products });
};

// POST /api/products
const createProduct = async (req, res) => {
  const product = await Product.create(pick(req.body, FIELDS));
  res.status(201).json({ success: true, product });
};

// PUT /api/products/:id
const updateProduct = async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, pick(req.body, FIELDS), {
    returnDocument: "after",
    runValidators: true,
  });
  if (!product) throw httpError(404, "Product not found");
  res.json({ success: true, product });
};

// DELETE /api/products/:id
const deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) throw httpError(404, "Product not found");
  res.json({ success: true, message: "Product deleted" });
};

module.exports = { getProducts, createProduct, updateProduct, deleteProduct };
