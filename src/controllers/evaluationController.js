const { apiSuccess } = require("../utils/apiResponse");

function evaluationHandler(req, res) {
  const data = {
    candidateName: process.env.CANDIDATE_NAME || "John Doe",
    email: process.env.CANDIDATE_EMAIL || "john@example.com",
    repositoryUrl: process.env.REPOSITORY_URL || "https://github.com/example/project",
    deployedUrl: process.env.DEPLOYED_URL || "https://example.com",
    externalIntegration: "Slack Webhook",
    features: ["Authentication", "AI Analysis", "Reminder Scheduler"],
  };
  return apiSuccess(req, res, data);
}

module.exports = { evaluationHandler };
