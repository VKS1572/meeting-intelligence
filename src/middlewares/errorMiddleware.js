const { apiError } = require("../utils/apiResponse");
const logger = require("../utils/logger");

function errorMiddleware(err, req, res, next) {
  logger.error("Unhandled error", {
    traceId: req.traceId,
    message: err.message,
    stack: err.stack,
  });

  if (res.headersSent) {
    return next(err);
  }

  return apiError(req, res, err.status || 500, err.code || "SERVER_ERROR", err.message || "Internal server error");
}

module.exports = errorMiddleware;
