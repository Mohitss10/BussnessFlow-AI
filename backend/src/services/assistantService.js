import { getGeminiClient, mapGeminiError } from '../integrations/gemini/geminiClient.js';
import { formatWorkspaceContext } from '../utils/formatContext.js';

export async function generateAssistantReply({ message, history = [], context }) {
  const ai = getGeminiClient();
  const contextText = formatWorkspaceContext(context);
  const historyTranscript = history
    .slice(-8)
    .map((item) => `${item.role === 'user' ? 'User' : 'Assistant'}: ${item.content}`)
    .join('\n\n');

  const prompt = [
    historyTranscript ? `Conversation so far:\n${historyTranscript}` : '',
    `Latest user question: ${message}`,
  ]
    .filter(Boolean)
    .join('\n\n');

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction: `You are BusinessFlow AI, an executive business intelligence advisor embedded inside a SaaS operations suite.
Analyze ONLY the user's real workspace data provided below and answer concisely with clear bullet points, concrete dollar figures, and actionable next steps.
Never invent fake company records. If a metric is missing, state that briefly and recommend next steps.

LIVE WORKSPACE SNAPSHOT:
${contextText}`,
      input: prompt,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'object',
          properties: {
            reply: {
              type: 'string',
              description: 'Clear, structured markdown answer with concise bullet points and actionable recommendations.',
            },
            metrics: {
              type: 'array',
              description: 'Up to 3 concise KPI highlight cards derived directly from the live workspace snapshot.',
              items: {
                type: 'object',
                properties: {
                  label: { type: 'string' },
                  value: { type: 'string' },
                  change: { type: 'string' },
                  positive: { type: 'boolean' },
                },
                required: ['label', 'value', 'change', 'positive'],
              },
            },
            followUpPrompt: {
              type: 'string',
              description: 'One smart follow-up question the user could ask next.',
            },
          },
          required: ['reply', 'metrics'],
        },
      },
    });

    const raw = interaction.output_text?.trim() || '{}';
    const data = JSON.parse(raw);

    return {
      reply: data.reply || 'I could not generate a response from the current snapshot.',
      metrics: Array.isArray(data.metrics) ? data.metrics.slice(0, 3) : [],
      followUpPrompt: data.followUpPrompt || '',
    };
  } catch (err) {
    throw mapGeminiError(err);
  }
}

export async function generateWorkspaceInsights({ context }) {
  const ai = getGeminiClient();
  const contextText = formatWorkspaceContext(context);

  try {
    const interaction = await ai.interactions.create({
      model: 'gemini-helium',
      system_instruction:
        'You are BusinessFlow AI. Generate 4 crisp, high-signal business intelligence insights strictly grounded in the provided workspace snapshot.',
      input: `Analyze this workspace snapshot and produce 4 prioritized insights covering revenue, customers, orders, and tasks:\n\n${contextText}`,
      store: false,
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              title: { type: 'string' },
              summary: { type: 'string' },
              impact: { type: 'string', enum: ['High', 'Medium', 'Low'] },
              category: { type: 'string' },
            },
            required: ['title', 'summary', 'impact', 'category'],
          },
        },
      },
    });

    const raw = interaction.output_text?.trim() || '[]';
    const parsedInsights = JSON.parse(raw);

    return {
      insights: Array.isArray(parsedInsights) ? parsedInsights.slice(0, 4) : [],
    };
  } catch (err) {
    throw mapGeminiError(err);
  }
}
