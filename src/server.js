require("dotenv").config();
const app = require("./app");
const { connectDatabase } = require("./config/db");
const { scheduleReminderJob } = require("./services/schedulerService");
const logger = require("./utils/logger");

const port = process.env.PORT || 4000;

async function startServer() {
  try {
    await connectDatabase();
    app.listen(port, () => {
      logger.info(`Meeting Intelligence service listening on port ${port}`);
    });
    scheduleReminderJob();
  } catch (error) {
    logger.error("Server failed to start", { message: error.message, stack: error.stack });
    process.exit(1);
  }
}

module.exports = { startServer };
