const mongoose = require("mongoose");

const reminderHistorySchema = new mongoose.Schema(
  {
    actionItemId: { type: mongoose.Schema.Types.ObjectId, ref: "ActionItem", required: true },
    deliveredAt: { type: Date, default: Date.now },
    deliveryMethod: { type: String, required: true },
    payload: { type: mongoose.Schema.Types.Mixed },
    status: { type: String, required: true, enum: ["SENT", "FAILED"] },
    error: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ReminderHistory", reminderHistorySchema);
