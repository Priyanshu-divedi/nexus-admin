const express = require("express");
const router = express.Router();

const {
  getOrders,
  getOrder,
  createOrder,
  updateOrder,
  deleteOrder,
} = require("../controllers/orderController");
const { protect, authorize } = require("../middleware/auth");

router.use(protect);

// Everyone logged in can look. Admins and editors can change.
router.get("/", getOrders);
router.get("/:orderNumber", getOrder);
router.post("/", authorize("Admin", "Editor"), createOrder);
router.put("/:orderNumber", authorize("Admin", "Editor"), updateOrder);
router.delete("/:orderNumber", authorize("Admin"), deleteOrder);

module.exports = router;
