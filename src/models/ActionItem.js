const mongoose = require("mongoose");

const citationSchema = new mongoose.Schema(
  {
    timestamp: { type: String, required: true },
    speaker: { type: String, required: true },
    text: { type: String, required: true },
  },
  { _id: false }
);

const actionItemSchema = new mongoose.Schema(
  {
    meetingId: { type: mongoose.Schema.Types.ObjectId, ref: "Meeting", required: true },
    task: { type: String, required: true, trim: true },
    assignee: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["PENDING", "IN_PROGRESS", "COMPLETED"],
      default: "PENDING",
    },
    dueDate: { type: Date },
    citations: { type: [citationSchema], default: [] },
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ActionItem", actionItemSchema);
