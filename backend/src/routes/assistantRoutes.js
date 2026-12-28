import { Router } from 'express';
import { handleAssistantChat, handleAssistantInsights } from '../controllers/assistantController.js';
import { requireAuth } from '../middleware/authMiddleware.js';
import { validateBody } from '../middleware/validateMiddleware.js';
import { chatRequestSchema, insightsRequestSchema } from '../validators/assistantValidator.js';

const router = Router();

router.post(
  '/chat',
  requireAuth,
  validateBody(chatRequestSchema, 'Invalid chat request payload.'),
  handleAssistantChat,
);

router.post(
  '/insights',
  requireAuth,
  validateBody(insightsRequestSchema, 'Invalid insights request payload.'),
  handleAssistantInsights,
);

export default router;
