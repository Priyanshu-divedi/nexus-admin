const bcrypt = require("bcryptjs");
const httpError = require("./httpError");

const checkPassword = (password) => {
  if (typeof password !== "string" || password.length < 8) {
    throw httpError(400, "Password must be at least 8 characters");
  }
  if (password.length > 72) throw httpError(400, "Password must be 72 characters or fewer");
};

const hashPassword = (password) => bcrypt.hash(password, 10);

module.exports = { checkPassword, hashPassword };
