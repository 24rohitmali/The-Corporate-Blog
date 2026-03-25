// Zod schema for post validation
import { z } from 'zod';
export const postSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  status: z.enum(['DRAFT', 'PUBLISHED']),
});
