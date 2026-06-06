const mongoose = require("mongoose");
const logger = require("../utils/logger");

async function connectDatabase() {
  const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/meeting-intelligence";
  try {
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    logger.info("Connected to MongoDB", { mongoUri });
  } catch (error) {
    logger.error("Failed to connect to MongoDB", {
      message: error.message,
      stack: error.stack,
    });
    throw error;
  }
}

module.exports = { connectDatabase };
