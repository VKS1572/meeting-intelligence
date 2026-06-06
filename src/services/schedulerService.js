const cron = require("node-cron");
const ActionItem = require("../models/ActionItem");
const ReminderHistory = require("../models/ReminderHistory");
const { sendReminder } = require("./notificationService");
const logger = require("../utils/logger");

async function runReminderCycle() {
  try {
    const now = new Date();
    const overdueItems = await ActionItem.find({
      status: { $ne: "COMPLETED" },
      dueDate: { $lt: now },
    });

    for (const item of overdueItems) {
      try {
        await sendReminder(item);
        await ReminderHistory.create({
          actionItemId: item.id,
          deliveryMethod: "Slack",
          payload: { task: item.task, assignee: item.assignee, dueDate: item.dueDate },
          status: "SENT",
        });
      } catch (error) {
        logger.error("Reminder delivery failed", { actionItemId: item.id, message: error.message });
        await ReminderHistory.create({
          actionItemId: item.id,
          deliveryMethod: "Slack",
          payload: { task: item.task, assignee: item.assignee, dueDate: item.dueDate },
          status: "FAILED",
          error: error.message,
        });
      }
    }
  } catch (error) {
    logger.error("Overdue reminder cycle failed", { message: error.message, stack: error.stack });
  }
}

function scheduleReminderJob() {
  if (!process.env.SLACK_WEBHOOK_URL) {
    logger.warn("SLACK_WEBHOOK_URL is not configured. Reminder scheduler is disabled.");
    return;
  }

  logger.info("Scheduling overdue reminder job to run every five minutes.");
  cron.schedule("*/5 * * * *", runReminderCycle, { timezone: process.env.TIMEZONE || "UTC" });
  runReminderCycle().catch((error) => logger.error("Initial reminder cycle failed", { message: error.message }));
}

module.exports = { scheduleReminderJob };
