const express = require("express");
const { evaluationHandler } = require("../controllers/evaluationController");
const router = express.Router();

router.get("/", evaluationHandler);

module.exports = router;
