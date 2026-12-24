const User = require("../models/User");
const httpError = require("../utils/httpError");
const pick = require("../utils/pick");
const { checkPassword, hashPassword } = require("../utils/password");

// GET /api/users
const getUsers = async (req, res) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json({ success: true, users });
};

// POST /api/users
const createUser = async (req, res) => {
  checkPassword(req.body.password);
  const data = pick(req.body, ["name", "email", "role", "status"]);
  const user = await User.create({ ...data, password: await hashPassword(req.body.password) });
  res.status(201).json({ success: true, user });
};

// PUT /api/users/:id
const updateUser = async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) throw httpError(404, "User not found");

  const changes = pick(req.body, ["name", "email", "role", "status"]);

  // Stops an admin from locking themselves out by accident
  if (user.id === req.user.id) {
    if (changes.role && changes.role !== "Admin") throw httpError(400, "You cannot change your own role");
    if (changes.status && changes.status !== "Active") throw httpError(400, "You cannot deactivate your own account");
  }

  user.set(changes);
  if (req.body.password) {
    checkPassword(req.body.password);
    user.password = await hashPassword(req.body.password);
  }
  await user.save();
  res.json({ success: true, user });
};

// DELETE /api/users/:id
const deleteUser = async (req, res) => {
  if (req.params.id === req.user.id) throw httpError(400, "You cannot delete your own account");
  const user = await User.findByIdAndDelete(req.params.id);
  if (!user) throw httpError(404, "User not found");
  res.json({ success: true, message: "User deleted" });
};

module.exports = { getUsers, createUser, updateUser, deleteUser };
