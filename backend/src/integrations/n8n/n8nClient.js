import { env } from '../../config/env.js';

function isSafeWebhookUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === 'localhost' ||
      host === '127.0.0.1' ||
      host === '169.254.169.254' ||
      host.startsWith('10.') ||
      host.startsWith('192.168.') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export async function triggerN8nEvent(eventName, payload) {
  if (!env.n8nWebhookUrl) {
    return { sent: false, reason: 'not_configured' };
  }
  if (!isSafeWebhookUrl(env.n8nWebhookUrl)) {
    return { sent: false, reason: 'blocked_unsafe_url' };
  }

  const headers = { 'Content-Type': 'application/json' };
  if (env.n8nWebhookSecret) {
    headers['X-Webhook-Secret'] = env.n8nWebhookSecret;
  }

  const response = await fetch(env.n8nWebhookUrl, {
    method: 'POST',
    headers,
    body: JSON.stringify({
      event: eventName,
      timestamp: new Date().toISOString(),
      payload,
    }),
  });

  return { sent: response.ok, status: response.status };
}
