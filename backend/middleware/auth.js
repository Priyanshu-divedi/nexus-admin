const jwt = require("jsonwebtoken");
const User = require("../models/User");
const httpError = require("../utils/httpError");

// Lets a request through only if it carries a valid login token
const protect = async (req, res, next) => {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) throw httpError(401, "Please log in to continue");

  const decoded = jwt.verify(token, process.env.JWT_SECRET); // bad or expired token -> 401 in errorHandler
  const user = await User.findById(decoded.id);
  if (!user) throw httpError(401, "This account no longer exists");
  if (user.status !== "Active") throw httpError(403, "This account is inactive");

  req.user = user;
  next();
};

// Lets a request through only for the listed roles, e.g. authorize("Admin", "Editor")
const authorize =
  (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      throw httpError(403, "You do not have permission to do this");
    }
    next();
  };

module.exports = { protect, authorize };
