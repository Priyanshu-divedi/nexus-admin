const express = require("express");
const router = express.Router();

const { getUsers, createUser, updateUser, deleteUser } = require("../controllers/userController");
const { protect, authorize } = require("../middleware/auth");

// Only admins can manage users
router.use(protect, authorize("Admin"));

router.route("/").get(getUsers).post(createUser);
router.route("/:id").put(updateUser).delete(deleteUser);

module.exports = router;
