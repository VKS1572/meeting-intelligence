const express = require("express");
const { registerUser, loginUser } = require("../controllers/authController");
const { validateBody } = require("../middlewares/validateMiddleware");
const { registerSchema, loginSchema } = require("../utils/validators");

const router = express.Router();

router.post("/register", validateBody(registerSchema), registerUser);
router.post("/login", validateBody(loginSchema), loginUser);

module.exports = router;
