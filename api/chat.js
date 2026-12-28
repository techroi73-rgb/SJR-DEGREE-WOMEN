import { z } from 'zod';
import { generateChatResponse } from '../server/chatEngine.mjs';

const chatRequestSchema = z.object({
  message: z.string().trim().min(1).max(1000),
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

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Use POST for chat requests.' });
  }

  const parsed = chatRequestSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Please enter a valid question.' });
  }

  try {
    const result = await generateChatResponse(parsed.data);
    return res.status(200).json(result);
  } catch (error) {
    console.error('Vercel chat error:', error instanceof Error ? error.message : 'unknown error');
    return res.status(503).json({ error: 'The assistant is temporarily unavailable. Please try again.' });
  }
}
