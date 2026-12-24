const Order = require("../models/Order");
const httpError = require("../utils/httpError");
const pick = require("../utils/pick");

const FIELDS = ["customer", "email", "date", "status", "payment", "items"];

// "1042" and "#ORD-1042" both mean order 1042
const parseOrderNumber = (param) => {
  const number = parseInt(String(param).replace(/\D/g, ""), 10);
  if (!Number.isInteger(number)) throw httpError(400, "That order number is not valid");
  return number;
};

// GET /api/orders
const getOrders = async (req, res) => {
  const orders = await Order.find().sort({ orderNumber: -1 });
  res.json({ success: true, orders });
};

// GET /api/orders/:orderNumber
const getOrder = async (req, res) => {
  const order = await Order.findOne({ orderNumber: parseOrderNumber(req.params.orderNumber) });
  if (!order) throw httpError(404, "Order not found");
  res.json({ success: true, order });
};

// POST /api/orders  (the number is given by the server: next after the highest one)
const createOrder = async (req, res) => {
  const data = pick(req.body, FIELDS);

  for (let attempt = 0; attempt < 3; attempt += 1) {
    const last = await Order.findOne().sort({ orderNumber: -1 }).select("orderNumber");
    try {
      const order = await Order.create({ ...data, orderNumber: last ? last.orderNumber + 1 : 1001 });
      return res.status(201).json({ success: true, order });
    } catch (error) {
      const clash = error.code === 11000 && error.keyPattern?.orderNumber;
      if (!clash || attempt === 2) throw error; // two people ordered at once: try the next number
    }
  }
};

// PUT /api/orders/:orderNumber
const updateOrder = async (req, res) => {
  const order = await Order.findOneAndUpdate(
    { orderNumber: parseOrderNumber(req.params.orderNumber) },
    pick(req.body, FIELDS),
    { returnDocument: "after", runValidators: true }
  );
  if (!order) throw httpError(404, "Order not found");
  res.json({ success: true, order });
};

// DELETE /api/orders/:orderNumber
const deleteOrder = async (req, res) => {
  const order = await Order.findOneAndDelete({ orderNumber: parseOrderNumber(req.params.orderNumber) });
  if (!order) throw httpError(404, "Order not found");
  res.json({ success: true, message: "Order deleted" });
};

module.exports = { getOrders, getOrder, createOrder, updateOrder, deleteOrder };
