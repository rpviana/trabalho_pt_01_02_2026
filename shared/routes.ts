import { z } from 'zod';
import { analysisItems, manuscripts } from './schema';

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
  manuscripts: {
    list: {
      method: 'GET' as const,
      path: '/api/manuscripts',
      responses: {
        200: z.array(z.custom<typeof manuscripts.$inferSelect>()),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
