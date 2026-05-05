import type {
  Campaign,
  CampaignListSuccessResponse,
} from '@superdsp/api-schemas/campaigns/campaign';

import { Controller, Get, Query } from '@nestjs/common';
import { randomUUID } from 'node:crypto';

const MOCK_CAMPAIGNS: Campaign[] = [
  {
    id: randomUUID(),
    name: 'Summer Sale 2026',
    status: 'active',
    budget: 50000,
    startDate: '2026-06-01',
    endDate: '2026-08-31',
  },
  {
    id: randomUUID(),
    name: 'Black Friday Blast',
    status: 'active',
    budget: 120000,
    startDate: '2026-11-20',
    endDate: '2026-11-30',
  },
  {
    id: randomUUID(),
    name: 'New Year Countdown',
    status: 'paused',
    budget: 30000,
    startDate: '2026-12-25',
    endDate: '2026-12-31',
  },
  {
    id: randomUUID(),
    name: 'Spring Festival',
    status: 'ended',
    budget: 20000,
    startDate: '2026-02-01',
    endDate: '2026-02-28',
  },
];

@Controller('campaigns')
export class CampaignController {
  @Get()
  findAll(@Query('q') q?: string): CampaignListSuccessResponse {
    const campaigns = q
      ? MOCK_CAMPAIGNS.filter((c) => c.name.toLowerCase().includes(q.toLowerCase()))
      : MOCK_CAMPAIGNS;

    return { status: 'success', data: campaigns };
  }
}
