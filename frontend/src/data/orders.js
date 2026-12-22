// Sample orders. The Orders page and the Dashboard both read from this list.
export const initialOrders = [
  {
    id: "#ORD-1042", customer: "Rahul Sharma", email: "rahul@gmail.com", date: "2026-12-19", status: "Delivered", payment: "UPI",
    items: [{ name: "Wireless Headphones", qty: 1, price: 2499 }]
  },
  {
    id: "#ORD-1041", customer: "Priya Verma", email: "priya@gmail.com", date: "2026-12-18", status: "Shipped", payment: "Card",
    items: [{ name: "Smart Watch", qty: 1, price: 3999 }]
  },
  {
    id: "#ORD-1040", customer: "Amit Kumar", email: "amit@gmail.com", date: "2026-12-17", status: "Pending", payment: "Cash on delivery",
    items: [{ name: "Laptop Stand", qty: 1, price: 999 }]
  },
  {
    id: "#ORD-1039", customer: "Neha Singh", email: "neha@gmail.com", date: "2026-12-16", status: "Delivered", payment: "UPI",
    items: [{ name: "Bluetooth Speaker", qty: 1, price: 1799 }]
  },
  {
    id: "#ORD-1038", customer: "Rohit Gupta", email: "rohit@gmail.com", date: "2026-12-15", status: "Delivered", payment: "Card",
    items: [{ name: "Wireless Headphones", qty: 2, price: 2499 }]
  },
  {
    id: "#ORD-1037", customer: "Priya Verma", email: "priya@gmail.com", date: "2026-12-14", status: "Cancelled", payment: "UPI",
    items: [{ name: "Smart Watch", qty: 1, price: 3999 }]
  },
  {
    id: "#ORD-1036", customer: "Rahul Sharma", email: "rahul@gmail.com", date: "2026-12-13", status: "Delivered", payment: "Cash on delivery",
    items: [{ name: "Bluetooth Speaker", qty: 1, price: 1799 }, { name: "Laptop Stand", qty: 1, price: 999 }]
  },
  {
    id: "#ORD-1035", customer: "Neha Singh", email: "neha@gmail.com", date: "2026-12-12", status: "Shipped", payment: "Card",
    items: [{ name: "Wireless Headphones", qty: 1, price: 2499 }, { name: "Bluetooth Speaker", qty: 1, price: 1799 }]
  },
  {
    id: "#ORD-1034", customer: "Amit Kumar", email: "amit@gmail.com", date: "2026-12-11", status: "Delivered", payment: "UPI",
    items: [{ name: "Smart Watch", qty: 1, price: 3999 }]
  },
  {
    id: "#ORD-1033", customer: "Rohit Gupta", email: "rohit@gmail.com", date: "2026-12-10", status: "Pending", payment: "UPI",
    items: [{ name: "Laptop Stand", qty: 2, price: 999 }]
  },
  {
    id: "#ORD-1032", customer: "Anjali Mehta", email: "anjali@gmail.com", date: "2026-12-09", status: "Delivered", payment: "Card",
    items: [{ name: "Bluetooth Speaker", qty: 2, price: 1799 }]
  },
  {
    id: "#ORD-1031", customer: "Vikram Patel", email: "vikram@gmail.com", date: "2026-12-08", status: "Delivered", payment: "Cash on delivery",
    items: [{ name: "Wireless Headphones", qty: 1, price: 2499 }]
  },
];

export const orderTotal = (order) =>
  order.items.reduce((sum, item) => sum + item.qty * item.price, 0);

export const orderStatuses = ["Pending", "Shipped", "Delivered", "Cancelled"];

export const statusTone = {
  Pending: "amber",
  Shipped: "blue",
  Delivered: "green",
  Cancelled: "red",
};

export const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });