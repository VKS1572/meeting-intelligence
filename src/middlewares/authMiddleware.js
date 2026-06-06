const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { apiError } = require("../utils/apiResponse");

module.exports = async function authMiddleware(req, res, next) {
  const authorization = req.headers.authorization;
  if (!authorization || !authorization.startsWith("Bearer ")) {
    return apiError(req, res, 401, "AUTH_REQUIRED", "Authorization token is missing or invalid");
  }

  const token = authorization.replace("Bearer ", "");
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || "supersecret");
    const user = await User.findById(payload.userId).select("email");
    if (!user) {
      return apiError(req, res, 401, "AUTH_INVALID", "The provided token is invalid");
    }
    req.user = user;
    next();
  } catch (error) {
    return apiError(req, res, 401, "AUTH_INVALID", "Authentication failed");
  }
};
