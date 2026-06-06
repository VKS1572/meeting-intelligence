const traceMiddleware = require("../middlewares/traceMiddleware");

describe("Trace middleware", () => {
  it("uses existing x-trace-id header when provided", () => {
    const req = { headers: { "x-trace-id": "existing-trace" } };
    const res = { setHeader: jest.fn() };
    const next = jest.fn();

    traceMiddleware(req, res, next);

    expect(req.traceId).toBe("existing-trace");
    expect(res.setHeader).toHaveBeenCalledWith("x-trace-id", "existing-trace");
    expect(next).toHaveBeenCalled();
  });

  it("generates a trace id when header is missing", () => {
    const req = { headers: {} };
    const res = { setHeader: jest.fn() };
    const next = jest.fn();

    traceMiddleware(req, res, next);

    expect(req.traceId).toBeDefined();
    expect(res.setHeader).toHaveBeenCalledWith("x-trace-id", expect.any(String));
    expect(next).toHaveBeenCalled();
  });
});
