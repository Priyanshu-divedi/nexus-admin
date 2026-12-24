// Run with:  npm run seed
// Makes the first admin account and, on an empty database, adds the sample data.
const dotenv = require("dotenv");
dotenv.config();

const crypto = require("crypto");
const mongoose = require("mongoose");

const User = require("./models/User");
const Product = require("./models/Product");
const Order = require("./models/Order");
const sample = require("./seedData");
const { checkPassword, hashPassword } = require("./utils/password");

const run = async () => {
  const { MONGODB_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  const ADMIN_NAME = process.env.ADMIN_NAME || "Admin User";

  if (!MONGODB_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("Add MONGODB_URI, ADMIN_EMAIL and ADMIN_PASSWORD to your .env file first");
  }
  checkPassword(ADMIN_PASSWORD);

  await mongoose.connect(MONGODB_URI);

  const email = ADMIN_EMAIL.trim().toLowerCase();
  if (await User.findOne({ email })) {
    console.log(`Admin ${email} already exists, leaving it as it is`);
  } else {
    await User.create({
      name: ADMIN_NAME,
      email,
      password: await hashPassword(ADMIN_PASSWORD),
      role: "Admin",
      status: "Active",
    });
    console.log(`Created admin ${email}`);
  }

  // Sample users get a random password nobody knows. An admin can set a new one from the Users page.
  if ((await User.countDocuments()) <= 1) {
    for (const u of sample.users) {
      if (u.email === email) continue;
      await User.create({ ...u, password: await hashPassword(crypto.randomBytes(18).toString("base64url")) });
    }
    console.log(`Added ${sample.users.length} sample users`);
  }

  if ((await Product.countDocuments()) === 0) {
    await Product.insertMany(sample.products);
    console.log(`Added ${sample.products.length} sample products`);
  }

  if ((await Order.countDocuments()) === 0) {
    await Order.insertMany(sample.orders);
    console.log(`Added ${sample.orders.length} sample orders`);
  }

  await mongoose.disconnect();
  console.log("Seed finished");
};

run().catch((error) => {
  console.error("Seed failed:", error.message);
  process.exit(1);
});
