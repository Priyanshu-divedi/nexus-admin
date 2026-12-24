const express = require("express");
const router = express.Router();

const { login, me, updateProfile, changePassword } = require("../controllers/authController");
const { protect } = require("../middleware/auth");
const rateLimit = require("../middleware/rateLimit");

// 10 tries per 15 minutes for the same email from the same place
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: "Too many login attempts. Try again in a few minutes",
});

router.post("/login", loginLimiter, login);
router.get("/me", protect, me);
router.put("/profile", protect, updateProfile);
router.put("/password", protect, changePassword);

module.exports = router;
