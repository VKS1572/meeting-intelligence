const { loginSchema, registerSchema, meetingSchema, actionItemSchema } = require("../utils/validators");

describe("Validators", () => {
  it("accepts a valid registration payload", () => {
    expect(registerSchema.parse({ email: "test@example.com", password: "secret123" })).toMatchObject({
      email: "test@example.com",
    });
  });

  it("rejects invalid email addresses", () => {
    expect(() => registerSchema.parse({ email: "bad-email", password: "secret" })).toThrow();
  });

  it("rejects meeting payloads missing required fields", () => {
    expect(() => meetingSchema.parse({ title: "Test Meeting" })).toThrow();
  });

  it("accepts a valid action item payload with optional due date", () => {
    expect(
      actionItemSchema.parse({
        meetingId: "123",
        task: "Prepare notes",
        assignee: "alice@example.com",
        dueDate: "2026-06-10T00:00:00Z",
      })
    ).toHaveProperty("meetingId", "123");
  });
});
