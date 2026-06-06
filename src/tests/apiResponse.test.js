const { apiSuccess, apiError } = require("../utils/apiResponse");

describe("API response helpers", () => {
  it("returns a structured success response", () => {
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    const req = { traceId: "trace-1" };

    apiSuccess(req, res, { hello: "world" }, 201);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({ traceId: "trace-1", success: true, data: { hello: "world" } });
  });

  it("returns a structured error response", () => {
    const res = { status: jest.fn().mockReturnThis(), json: jest.fn() };
    const req = { traceId: "trace-2" };

    apiError(req, res, 400, "VALIDATION_ERROR", "Bad request");

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      traceId: "trace-2",
      success: false,
      error: { code: "VALIDATION_ERROR", message: "Bad request" },
    });
  });
});
