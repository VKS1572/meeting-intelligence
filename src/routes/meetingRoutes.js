const express = require("express");
const {
  createMeeting,
  getMeetingById,
  listMeetings,
  analyzeMeeting,
} = require("../controllers/meetingController");
const { validateBody, validateParams, validateQuery } = require("../middlewares/validateMiddleware");
const { meetingSchema, objectIdParamSchema, meetingListQuerySchema } = require("../utils/validators");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.use(authMiddleware);

router.post("/", validateBody(meetingSchema), createMeeting);
router.get("/", validateQuery(meetingListQuerySchema), listMeetings);
router.get("/:id", validateParams(objectIdParamSchema), getMeetingById);
router.post("/:id/analyze", validateParams(objectIdParamSchema), analyzeMeeting);

module.exports = router;
