import { generateAssistantReply, generateWorkspaceInsights } from '../services/assistantService.js';
import { triggerN8nEvent } from '../integrations/n8n/n8nClient.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const handleAssistantChat = asyncHandler(async (req, res) => {
  const result = await generateAssistantReply(req.validatedBody);

  // Fire optional workflow webhook without blocking the user response
  void triggerN8nEvent('assistant.chat.completed', {
    uid: req.user?.uid,
    followUpSuggested: Boolean(result.followUpPrompt),
  }).catch(() => {});

  res.json(result);
});

export const handleAssistantInsights = asyncHandler(async (req, res) => {
  const result = await generateWorkspaceInsights(req.validatedBody);

  void triggerN8nEvent('assistant.insights.generated', {
    uid: req.user?.uid,
    count: result.insights.length,
  }).catch(() => {});

  res.json(result);
});
