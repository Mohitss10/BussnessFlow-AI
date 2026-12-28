import { getGeminiClient, mapGeminiError } from '../integrations/gemini/geminiClient.js';
import { formatWorkspaceContext } from '../utils/formatContext.js';

const VALID_IMPACTS = new Set(['High', 'Medium', 'Low']);

function safeParseModelJson(raw, fallback) {
  const text = String(raw ?? '').trim();
  if (!text) return fallback;
  try {
    return JSON.parse(text);
  } catch {
    const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenced?.[1]) {
      try {
        return JSON.parse(fenced[1].trim());
      } catch {
        // Fall through
      }
    }
    const objStart = text.indexOf('{');
    const objEnd = text.lastIndexOf('}');
    const arrStart = text.indexOf('[');
    const arrEnd = text.lastIndexOf(']');
    if (Array.isArray(fallback) && arrStart !== -1 && arrEnd > arrStart) {
      try {
        return JSON.parse(text.slice(arrStart, arrEnd + 1));
      } catch {
        // Fall through
      }
    }
    if (objStart !== -1 && objEnd > objStart) {
      try {
        return JSON.parse(text.slice(objStart, objEnd + 1));
      } catch {
        // Fall through
      }
    }
    return fallback;
  }
}

function normalizeMetrics(metrics) {
  if (!Array.isArray(metrics)) return [];
  return metrics
    .slice(0, 3)
    .filter((m) => m && typeof m === 'object')
    .map((m) => ({
      label: String(m.label ?? 'Metric').trim().slice(0, 60) || 'Metric',
      value: String(m.value ?? '-').trim().slice(0, 60) || '-',
      change: String(m.change ?? '').trim().slice(0, 60),
      positive: Boolean(m.positive),
    }));
}

function normalizeInsights(insights) {
  if (!Array.isArray(insights)) return [];
  return insights
    .slice(0, 4)
    .filter((ins) => ins && typeof ins === 'object')
    .map((ins) => ({
      title: String(ins.title ?? 'Business Insight').trim().slice(0, 160) || 'Business Insight',
      summary: String(ins.summary ?? 'Review your latest workspace metrics for opportunities.').trim().slice(0, 1200) || 'Review your latest workspace metrics.',
      impact: VALID_IMPACTS.has(ins.impact) ? ins.impact : 'Medium',
      category: String(ins.category ?? 'Operations').trim().slice(0, 60) || 'Operations',
    }));
}

export async function generateAssistantReply({ message, history = [], context }) {
  const ai = getGeminiClient();
  const contextText = formatWorkspaceContext(context);
  const historyTranscript = history
    .filter((item) => item && typeof item.content === 'string' && item.content.trim())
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

    const raw = interaction.output_text?.trim() || '';
    const data = safeParseModelJson(raw, null);
    if (!data || typeof data !== 'object') {
      return {
        reply: raw || 'I could not generate a response from the current snapshot.',
        metrics: [],
        followUpPrompt: '',
      };
    }

    return {
      reply: String(data.reply || raw || 'I could not generate a response from the current snapshot.').slice(0, 12000),
      metrics: normalizeMetrics(data.metrics),
      followUpPrompt: typeof data.followUpPrompt === 'string' ? data.followUpPrompt.slice(0, 300) : '',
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
    const parsedInsights = safeParseModelJson(raw, []);

    return {
      insights: normalizeInsights(parsedInsights),
    };
  } catch (err) {
    throw mapGeminiError(err);
  }
}
