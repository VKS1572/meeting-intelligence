const express = require("express");
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerDocument = require("./config/swagger");
const traceMiddleware = require("./middlewares/traceMiddleware");
const errorMiddleware = require("./middlewares/errorMiddleware");
const authRoutes = require("./routes/authRoutes");
const meetingRoutes = require("./routes/meetingRoutes");
const actionItemRoutes = require("./routes/actionItemRoutes");
const evaluationRoutes = require("./routes/evaluationRoutes");
const logger = require("./utils/logger");

const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(traceMiddleware);

app.use((req, res, next) => {
  logger.info(`${req.method} ${req.path}`, {
    traceId: req.traceId,
    method: req.method,
    path: req.path,
  });
  next();
});

app.use("/api/auth", authRoutes);
app.use("/api/meetings", meetingRoutes);
app.use("/api/action-items", actionItemRoutes);
app.use("/api/evaluation", evaluationRoutes);

app.get("/health", (req, res) => {
  res.json({ status: "UP", traceId: req.traceId, success: true });
});

app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use(errorMiddleware);

module.exports = app;
