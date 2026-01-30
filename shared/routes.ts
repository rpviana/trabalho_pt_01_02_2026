import { z } from 'zod';
import { insertAnalysisItemSchema, analysisItems } from './schema';

export const api = {
  analysis: {
    list: {
      method: 'GET' as const,
      path: '/api/analysis',
      responses: {
        200: z.array(z.custom<typeof analysisItems.$inferSelect>()),
      },
    },
  },
};
