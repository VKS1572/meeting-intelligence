const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { apiSuccess, apiError } = require("../utils/apiResponse");

async function registerUser(req, res) {
  const { email, password } = req.body;
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    return apiError(req, res, 400, "USER_EXISTS", "A user with that email already exists.");
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ email, passwordHash });
  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET || "supersecret", {
    expiresIn: "7d",
  });

  return apiSuccess(req, res, { token, user: { id: user.id, email: user.email } }, 201);
}

async function loginUser(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return apiError(req, res, 401, "INVALID_CREDENTIALS", "Email or password is incorrect.");
  }

  const isValid = await bcrypt.compare(password, user.passwordHash);
  if (!isValid) {
    return apiError(req, res, 401, "INVALID_CREDENTIALS", "Email or password is incorrect.");
  }

  const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET || "supersecret", {
    expiresIn: "7d",
  });
  return apiSuccess(req, res, { token, user: { id: user.id, email: user.email } });
}

module.exports = { registerUser, loginUser };
