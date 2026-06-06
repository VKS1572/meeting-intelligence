const { z } = require("zod");

const registerSchema = z.object({
  email: z.string().email({ message: "A valid email is required." }),
  password: z.string().min(6, "Password must be at least 6 characters."),
});

const loginSchema = z.object({
  email: z.string().email({ message: "A valid email is required." }),
  password: z.string().min(1, "Password is required."),
});

const transcriptItemSchema = z.object({
  timestamp: z.string().min(1, "Transcript timestamp is required."),
  speaker: z.string().min(1, "Transcript speaker is required."),
  text: z.string().min(1, "Transcript text is required."),
});

const meetingSchema = z.object({
  title: z.string().min(1, "Meeting title is required."),
  participants: z.array(z.string().email({ message: "Participant email must be valid." })).min(1, "At least one participant is required."),
  meetingDate: z.string().refine((value) => !Number.isNaN(Date.parse(value)), {
    message: "Meeting date must be a valid ISO date string.",
  }),
  transcript: z.array(transcriptItemSchema).min(1, "A meeting transcript is required."),
});

const objectIdParamSchema = z.object({
  id: z.string().min(1, "A valid id is required."),
});

const meetingListQuerySchema = z.object({
  page: z.string().optional(),
  limit: z.string().optional(),
  participant: z.string().optional(),
}).transform((query) => ({
  page: query.page ? Number(query.page) : 1,
  limit: query.limit ? Number(query.limit) : 20,
  participant: query.participant,
}));

const actionItemSchema = z.object({
  meetingId: z.string().min(1, "Meeting ID is required."),
  task: z.string().min(1, "Task text is required."),
  assignee: z.string().min(1, "Assignee is required."),
  status: z.enum(["PENDING", "IN_PROGRESS", "COMPLETED"]).optional(),
  dueDate: z.string().optional().refine((value) => !value || !Number.isNaN(Date.parse(value)), {
    message: "Due date must be a valid ISO date string.",
  }),
});

const actionItemStatusSchema = z.object({
  status: z.enum(["PENDING", "IN_PROGRESS", "COMPLETED"]),
});

const actionItemQuerySchema = z.object({
  status: z.enum(["PENDING", "IN_PROGRESS", "COMPLETED"]).optional(),
  assignee: z.string().optional(),
  meetingId: z.string().optional(),
});

module.exports = {
  registerSchema,
  loginSchema,
  meetingSchema,
  objectIdParamSchema,
  meetingListQuerySchema,
  actionItemSchema,
  actionItemStatusSchema,
  actionItemQuerySchema,
};
