const express = require("express");
const router = express.Router();

const {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} = require("../controllers/productController");
const { protect, authorize } = require("../middleware/auth");

router.use(protect);

// Everyone logged in can look. Admins and editors can change.
router.get("/", getProducts);
router.post("/", authorize("Admin", "Editor"), createProduct);
router.put("/:id", authorize("Admin", "Editor"), updateProduct);
router.delete("/:id", authorize("Admin", "Editor"), deleteProduct);

module.exports = router;
