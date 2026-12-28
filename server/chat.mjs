import express from 'express';
import { z } from 'zod';
import { generateChatResponse } from './chatEngine.mjs';

const chatRequestSchema = z.object({
  message: z.string().trim().min(1, 'Please enter a message.').max(1000, 'Message is too long.'),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().max(2000),
      })
    )
    .max(14)
    .optional()
    .default([]),
});

// Lightweight in-memory rate limiter (30 requests per minute per IP)
const rateBucket = new Map();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 30;

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateBucket.get(ip);
  if (!entry || now > entry.resetAt) {
    rateBucket.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_REQUESTS;
}

export const chatApp = express();
chatApp.disable('x-powered-by');

chatApp.use((_request, response, next) => {
  response.set('Cache-Control', 'no-store');
  next();
});

chatApp.post('/', express.json({ limit: '32kb' }), async (request, response) => {
  if (!request.is('application/json')) {
    return response.status(415).json({ error: 'Send chat requests as JSON.' });
  }

  const clientIp = String(request.headers['x-forwarded-for'] || request.ip || 'unknown').split(',')[0].trim();
  if (isRateLimited(clientIp)) {
    return response.status(429).json({ error: 'Too many messages sent. Please wait a moment and try again.' });
  }

  const parsed = chatRequestSchema.safeParse(request.body);
  if (!parsed.success) {
    return response.status(400).json({ error: 'Please enter a valid question.' });
  }

  try {
    const result = await generateChatResponse(parsed.data);
    return response.status(200).json(result);
  } catch (error) {
    console.error('Chatbot processing error:', error instanceof Error ? error.message : 'unknown error');
    return response.status(503).json({ error: 'The assistant is temporarily unavailable. Please try again.' });
  }
});

chatApp.all('/', (_request, response) => {
  response.set('Allow', 'POST').status(405).json({ error: 'Use POST for chat requests.' });
});

chatApp.use((error, _request, response, next) => {
  if (response.headersSent) return next(error);
  if (error.status === 413) return response.status(413).json({ error: 'Request payload is too large.' });
  if (error.status >= 400 && error.status < 500) return response.status(400).json({ error: 'Invalid chat request.' });
  return response.status(500).json({ error: 'Unable to process chat request.' });
});
