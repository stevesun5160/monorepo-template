import { z } from 'zod';

import { createResponseSchema } from '@/base/api';

export const CampaignSchema = z.object({
  id: z.uuid(),
  name: z.string().check(z.minLength(1), z.maxLength(100)),
  status: z.enum(['active', 'paused', 'ended']),
  budget: z.int().check(z.gte(1)),
  startDate: z.iso.date(),
  endDate: z.iso.date(),
});

export const CampaignListResponseSchema = createResponseSchema(z.array(CampaignSchema));

export type Campaign = z.infer<typeof CampaignSchema>;
export type CampaignListResponse = z.infer<typeof CampaignListResponseSchema>;
export type CampaignListSuccessResponse = Extract<CampaignListResponse, { status: 'success' }>;
