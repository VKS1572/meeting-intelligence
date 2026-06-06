const express = require("express");
const {
  createActionItem,
  updateActionItemStatus,
  listActionItems,
  listOverdueActionItems,
} = require("../controllers/actionItemController");
const { validateBody, validateParams, validateQuery } = require("../middlewares/validateMiddleware");
const {
  actionItemSchema,
  actionItemStatusSchema,
  actionItemQuerySchema,
  objectIdParamSchema,
} = require("../utils/validators");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.use(authMiddleware);

router.post("/", validateBody(actionItemSchema), createActionItem);
router.patch("/:id/status", validateParams(objectIdParamSchema), validateBody(actionItemStatusSchema), updateActionItemStatus);
router.get("/", validateQuery(actionItemQuerySchema), listActionItems);
router.get("/overdue", listOverdueActionItems);

module.exports = router;
