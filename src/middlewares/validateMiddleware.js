const { apiError } = require("../utils/apiResponse");

function validateBody(schema) {
  return (req, res, next) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      const message = error.errors ? error.errors.map((item) => item.message).join("; ") : error.message;
      return apiError(req, res, 400, "VALIDATION_ERROR", message);
    }
  };
}

function validateParams(schema) {
  return (req, res, next) => {
    try {
      req.params = schema.parse(req.params);
      next();
    } catch (error) {
      const message = error.errors ? error.errors.map((item) => item.message).join("; ") : error.message;
      return apiError(req, res, 400, "VALIDATION_ERROR", message);
    }
  };
}

function validateQuery(schema) {
  return (req, res, next) => {
    try {
      req.query = schema.parse(req.query);
      next();
    } catch (error) {
      const message = error.errors ? error.errors.map((item) => item.message).join("; ") : error.message;
      return apiError(req, res, 400, "VALIDATION_ERROR", message);
    }
  };
}

module.exports = { validateBody, validateParams, validateQuery };
