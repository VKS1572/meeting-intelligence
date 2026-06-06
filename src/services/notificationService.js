const axios = require("axios");
const logger = require("../utils/logger");

async function sendSlackReminder(actionItem) {
  const webhookUrl = process.env.SLACK_WEBHOOK_URL;
  if (!webhookUrl) {
    throw new Error("Slack webhook URL is not configured.");
  }

  const text = `Reminder: *${actionItem.task}*\nAssigned To: ${actionItem.assignee}\nStatus: ${actionItem.status}\nDue Date: ${actionItem.dueDate ? new Date(actionItem.dueDate).toISOString().split("T")[0] : "No due date"}`;

  const response = await axios.post(webhookUrl, { text });
  logger.info("Sent Slack reminder", { actionItemId: actionItem.id, status: response.status });
  return response.data;
}

async function sendReminder(actionItem) {
  if (process.env.SLACK_WEBHOOK_URL) {
    return sendSlackReminder(actionItem);
  }
  throw new Error("No reminder integration configured. Set SLACK_WEBHOOK_URL.");
}

module.exports = { sendReminder };
