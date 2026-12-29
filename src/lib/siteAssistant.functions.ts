import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';
import { answerVisitorQuestion } from './siteAssistant.server';

const inputSchema = z.object({
  // Oversized or extra input is rejected here, before any paid model call.
  message: z.string().min(1).max(1000),
  previousQuestions: z.array(z.string().max(1000)).max(20),
});

export const askSiteAssistant = createServerFn({ method: 'POST' })
  .inputValidator((data) => inputSchema.parse(data))
  .handler(async ({ data }) => answerVisitorQuestion(data.message, data.previousQuestions));
