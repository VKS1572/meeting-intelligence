const Meeting = require("../models/Meeting");
const ActionItem = require("../models/ActionItem");
const { analyzeMeetingTranscript } = require("../services/aiService");
const { apiSuccess, apiError } = require("../utils/apiResponse");

async function createMeeting(req, res) {
  const { title, participants, meetingDate, transcript } = req.body;
  const meeting = await Meeting.create({
    title,
    participants,
    meetingDate: new Date(meetingDate),
    transcript,
    createdBy: req.user.id,
  });
  return apiSuccess(req, res, meeting, 201);
}

async function listMeetings(req, res) {
  const { page, limit, participant } = req.query;
  const filter = {};
  if (participant) {
    filter.participants = participant;
  }
  const total = await Meeting.countDocuments(filter);
  const meetings = await Meeting.find(filter)
    .sort({ meetingDate: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  return apiSuccess(req, res, {
    meta: { page, limit, total },
    items: meetings,
  });
}

async function getMeetingById(req, res) {
  const { id } = req.params;
  const meeting = await Meeting.findById(id);
  if (!meeting) {
    return apiError(req, res, 404, "NOT_FOUND", "Meeting not found.");
  }
  return apiSuccess(req, res, meeting);
}

async function analyzeMeeting(req, res) {
  const { id } = req.params;
  const meeting = await Meeting.findById(id);
  if (!meeting) {
    return apiError(req, res, 404, "NOT_FOUND", "Meeting not found.");
  }

  const analysis = await analyzeMeetingTranscript(meeting.transcript);
  meeting.analysis = { ...analysis, analyzedAt: new Date() };
  await meeting.save();

  const actionItemRecords = [];
  for (const item of analysis.actionItems) {
    const existing = await ActionItem.findOne({
      meetingId: meeting.id,
      task: item.task,
      assignee: item.assignee,
    });
    if (!existing) {
      const createdItem = await ActionItem.create({
        meetingId: meeting.id,
        task: item.task,
        assignee: item.assignee,
        dueDate: item.dueDate ? new Date(item.dueDate) : undefined,
        citations: item.citations,
        createdBy: req.user.id,
      });
      actionItemRecords.push(createdItem);
    }
  }

  return apiSuccess(req, res, { meeting, generatedActionItems: actionItemRecords });
}

module.exports = { createMeeting, listMeetings, getMeetingById, analyzeMeeting };
