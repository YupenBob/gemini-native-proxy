/**
 * Gemini Native Proxy - Google native API format
 * Directly proxies to: generativelanguage.googleapis.com/{version}/models/...:generateContent
 */
import type { VercelRequest, VercelResponse } from '@vercel/node';

const GEMINI_BASE = 'https://generativelanguage.googleapis.com';
const VERSION = 'v1beta';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  const { method, body, query } = req;

  if (method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-goog-api-key, x-goog-api-client');
    res.status(200).end();
    return;
  }

  // Get API key from query or default env
  const apiKey = (query.key as string) || process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(401).json({ error: 'API key required via ?key=YOUR_KEY or GEMINI_API_KEY env' });
    return;
  }

  // Build model from query or body
  const model = (query.model as string) || body?.model || 'gemini-2.0-flash';
  
  // Build target URL - Google native format
  const targetUrl = `${GEMINI_BASE}/${VERSION}/models/${model}:generateContent?key=${apiKey}`;

  try {
    const upstreamRes = await fetch(targetUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {}),
    });

    const text = await upstreamRes.text();

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, x-goog-api-key');

    try {
      res.status(upstreamRes.status).json(JSON.parse(text));
    } catch {
      res.status(upstreamRes.status).send(text);
    }
  } catch (err: any) {
    res.status(502).json({ error: err.message });
  }
}
