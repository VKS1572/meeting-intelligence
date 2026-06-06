function apiSuccess(req, res, data, statusCode = 200) {
  return res.status(statusCode).json({
    traceId: req.traceId,
    success: true,
    data,
  });
}

function apiError(req, res, statusCode, code, message) {
  return res.status(statusCode).json({
    traceId: req.traceId,
    success: false,
    error: {
      code,
      message,
    },
  });
}

module.exports = { apiSuccess, apiError };
