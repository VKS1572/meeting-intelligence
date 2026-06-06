const mongoose = require("mongoose");

const citationSchema = new mongoose.Schema(
  {
    timestamp: { type: String, required: true },
    speaker: { type: String, required: true },
    text: { type: String, required: true },
  },
  { _id: false }
);

const actionItemAnalysisSchema = new mongoose.Schema(
  {
    task: { type: String, required: true },
    assignee: { type: String, required: true },
    dueDate: { type: Date },
    citations: { type: [citationSchema], default: [] },
    sourceTimestamp: { type: String },
  },
  { _id: false }
);

const meetingSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    participants: { type: [String], required: true },
    meetingDate: { type: Date, required: true },
    transcript: [
      {
        timestamp: { type: String, required: true },
        speaker: { type: String, required: true },
        text: { type: String, required: true },
      },
    ],
    analysis: {
      summary: [
        {
          text: { type: String, required: true },
          citations: { type: [citationSchema], default: [] },
        },
      ],
      decisions: [
        {
          text: { type: String, required: true },
          citations: { type: [citationSchema], default: [] },
        },
      ],
      followUps: [
        {
          text: { type: String, required: true },
          citations: { type: [citationSchema], default: [] },
        },
      ],
      actionItems: [actionItemAnalysisSchema],
      analyzedAt: { type: Date },
    },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Meeting", meetingSchema);
