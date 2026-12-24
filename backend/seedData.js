// Sample data for "npm run seed" (same as the frontend demo data)
module.exports = {
  "users": [
    {
      "name": "Rahul Sharma",
      "email": "rahul@gmail.com",
      "role": "Admin",
      "status": "Active"
    },
    {
      "name": "Priya Verma",
      "email": "priya@gmail.com",
      "role": "User",
      "status": "Active"
    },
    {
      "name": "Amit Kumar",
      "email": "amit@gmail.com",
      "role": "Editor",
      "status": "Inactive"
    },
    {
      "name": "Neha Singh",
      "email": "neha@gmail.com",
      "role": "User",
      "status": "Active"
    },
    {
      "name": "Rohit Gupta",
      "email": "rohit@gmail.com",
      "role": "User",
      "status": "Active"
    },
    {
      "name": "Anjali Mehta",
      "email": "anjali@gmail.com",
      "role": "Editor",
      "status": "Active"
    },
    {
      "name": "Vikram Patel",
      "email": "vikram@gmail.com",
      "role": "User",
      "status": "Inactive"
    },
    {
      "name": "Sneha Iyer",
      "email": "sneha@gmail.com",
      "role": "User",
      "status": "Active"
    }
  ],
  "products": [
    {
      "name": "Wireless Headphones",
      "category": "Electronics",
      "price": 2499,
      "stock": 45
    },
    {
      "name": "Smart Watch",
      "category": "Accessories",
      "price": 3999,
      "stock": 12
    },
    {
      "name": "Laptop Stand",
      "category": "Office",
      "price": 999,
      "stock": 0
    },
    {
      "name": "Bluetooth Speaker",
      "category": "Electronics",
      "price": 1799,
      "stock": 28
    },
    {
      "name": "Mechanical Keyboard",
      "category": "Electronics",
      "price": 3499,
      "stock": 18
    },
    {
      "name": "HD Webcam",
      "category": "Electronics",
      "price": 2199,
      "stock": 6
    },
    {
      "name": "Wireless Mouse",
      "category": "Accessories",
      "price": 799,
      "stock": 60
    },
    {
      "name": "Laptop Backpack",
      "category": "Accessories",
      "price": 1499,
      "stock": 0
    }
  ],
  "orders": [
    {
      "orderNumber": 1042,
      "customer": "Rahul Sharma",
      "email": "rahul@gmail.com",
      "date": "2026-12-19",
      "status": "Delivered",
      "payment": "UPI",
      "items": [
        {
          "name": "Wireless Headphones",
          "qty": 1,
          "price": 2499
        }
      ]
    },
    {
      "orderNumber": 1041,
      "customer": "Priya Verma",
      "email": "priya@gmail.com",
      "date": "2026-12-18",
      "status": "Shipped",
      "payment": "Card",
      "items": [
        {
          "name": "Smart Watch",
          "qty": 1,
          "price": 3999
        }
      ]
    },
    {
      "orderNumber": 1040,
      "customer": "Amit Kumar",
      "email": "amit@gmail.com",
      "date": "2026-12-17",
      "status": "Pending",
      "payment": "Cash on delivery",
      "items": [
        {
          "name": "Laptop Stand",
          "qty": 1,
          "price": 999
        }
      ]
    },
    {
      "orderNumber": 1039,
      "customer": "Neha Singh",
      "email": "neha@gmail.com",
      "date": "2026-12-16",
      "status": "Delivered",
      "payment": "UPI",
      "items": [
        {
          "name": "Bluetooth Speaker",
          "qty": 1,
          "price": 1799
        }
      ]
    },
    {
      "orderNumber": 1038,
      "customer": "Rohit Gupta",
      "email": "rohit@gmail.com",
      "date": "2026-12-15",
      "status": "Delivered",
      "payment": "Card",
      "items": [
        {
          "name": "Wireless Headphones",
          "qty": 2,
          "price": 2499
        }
      ]
    },
    {
      "orderNumber": 1037,
      "customer": "Priya Verma",
      "email": "priya@gmail.com",
      "date": "2026-12-14",
      "status": "Cancelled",
      "payment": "UPI",
      "items": [
        {
          "name": "Smart Watch",
          "qty": 1,
          "price": 3999
        }
      ]
    },
    {
      "orderNumber": 1036,
      "customer": "Rahul Sharma",
      "email": "rahul@gmail.com",
      "date": "2026-12-13",
      "status": "Delivered",
      "payment": "Cash on delivery",
      "items": [
        {
          "name": "Bluetooth Speaker",
          "qty": 1,
          "price": 1799
        },
        {
          "name": "Laptop Stand",
          "qty": 1,
          "price": 999
        }
      ]
    },
    {
      "orderNumber": 1035,
      "customer": "Neha Singh",
      "email": "neha@gmail.com",
      "date": "2026-12-12",
      "status": "Shipped",
      "payment": "Card",
      "items": [
        {
          "name": "Wireless Headphones",
          "qty": 1,
          "price": 2499
        },
        {
          "name": "Bluetooth Speaker",
          "qty": 1,
          "price": 1799
        }
      ]
    },
    {
      "orderNumber": 1034,
      "customer": "Amit Kumar",
      "email": "amit@gmail.com",
      "date": "2026-12-11",
      "status": "Delivered",
      "payment": "UPI",
      "items": [
        {
          "name": "Smart Watch",
          "qty": 1,
          "price": 3999
        }
      ]
    },
    {
      "orderNumber": 1033,
      "customer": "Rohit Gupta",
      "email": "rohit@gmail.com",
      "date": "2026-12-10",
      "status": "Pending",
      "payment": "UPI",
      "items": [
        {
          "name": "Laptop Stand",
          "qty": 2,
          "price": 999
        }
      ]
    },
    {
      "orderNumber": 1032,
      "customer": "Anjali Mehta",
      "email": "anjali@gmail.com",
      "date": "2026-12-09",
      "status": "Delivered",
      "payment": "Card",
      "items": [
        {
          "name": "Bluetooth Speaker",
          "qty": 2,
          "price": 1799
        }
      ]
    },
    {
      "orderNumber": 1031,
      "customer": "Vikram Patel",
      "email": "vikram@gmail.com",
      "date": "2026-12-08",
      "status": "Delivered",
      "payment": "Cash on delivery",
      "items": [
        {
          "name": "Wireless Headphones",
          "qty": 1,
          "price": 2499
        }
      ]
    }
  ]
};
