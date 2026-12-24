const bcrypt = require("bcryptjs");
const User = require("../models/User");
const httpError = require("../utils/httpError");
const { signToken } = require("../utils/token");
const { checkPassword, hashPassword } = require("../utils/password");

// Used when the email does not exist, so a wrong email and a wrong password take the same time
const DUMMY_HASH = bcrypt.hashSync("not-a-real-password", 10);

// POST /api/auth/login
const login = async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const password = String(req.body.password || "");
  if (!email || !password) throw httpError(400, "Enter your email and password");

  const user = await User.findOne({ email }).select("+password");
  const matches = await bcrypt.compare(password, user ? user.password : DUMMY_HASH);
  if (!user || !matches) throw httpError(401, "Invalid email or password");
  if (user.status !== "Active") throw httpError(403, "This account is inactive");

  res.json({ success: true, token: signToken(user.id), user });
};

// GET /api/auth/me  (used to keep someone logged in after a refresh)
const me = async (req, res) => {
  res.json({ success: true, user: req.user });
};

// PUT /api/auth/profile
const updateProfile = async (req, res) => {
  const user = req.user;
  if (req.body.name !== undefined) user.name = req.body.name;
  if (req.body.email !== undefined) user.email = req.body.email;
  await user.save();
  res.json({ success: true, user });
};

// PUT /api/auth/password
const changePassword = async (req, res) => {
  const { currentPassword, newPassword } = req.body;
  checkPassword(newPassword);

  const user = await User.findById(req.user.id).select("+password");
  const matches = await bcrypt.compare(String(currentPassword || ""), user.password);
  if (!matches) throw httpError(400, "Current password is not correct");

  user.password = await hashPassword(newPassword);
  await user.save();
  res.json({ success: true, message: "Password updated" });
};

module.exports = { login, me, updateProfile, changePassword };
