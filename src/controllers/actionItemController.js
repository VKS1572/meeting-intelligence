const ActionItem = require("../models/ActionItem");
const Meeting = require("../models/Meeting");
const { apiSuccess, apiError } = require("../utils/apiResponse");

async function createActionItem(req, res) {
  const { meetingId, task, assignee, status, dueDate } = req.body;
  const meeting = await Meeting.findById(meetingId);
  if (!meeting) {
    return apiError(req, res, 404, "NOT_FOUND", "Meeting not found.");
  }

  const actionItem = await ActionItem.create({
    meetingId,
    task,
    assignee,
    status: status || "PENDING",
    dueDate: dueDate ? new Date(dueDate) : undefined,
    createdBy: req.user.id,
  });

  return apiSuccess(req, res, actionItem, 201);
}

async function updateActionItemStatus(req, res) {
  const { id } = req.params;
  const { status } = req.body;
  const actionItem = await ActionItem.findById(id);
  if (!actionItem) {
    return apiError(req, res, 404, "NOT_FOUND", "Action item not found.");
  }

  actionItem.status = status;
  await actionItem.save();
  return apiSuccess(req, res, actionItem);
}

async function listActionItems(req, res) {
  const { status, assignee, meetingId } = req.query;
  const filter = {};
  if (status) filter.status = status;
  if (assignee) filter.assignee = assignee;
  if (meetingId) filter.meetingId = meetingId;

  const items = await ActionItem.find(filter).sort({ dueDate: 1, createdAt: -1 });
  return apiSuccess(req, res, items);
}

async function listOverdueActionItems(req, res) {
  const now = new Date();
  const items = await ActionItem.find({
    status: { $ne: "COMPLETED" },
    dueDate: { $lt: now },
  }).sort({ dueDate: 1 });
  return apiSuccess(req, res, items);
}

module.exports = { createActionItem, updateActionItemStatus, listActionItems, listOverdueActionItems };
