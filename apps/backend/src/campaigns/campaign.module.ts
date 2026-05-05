import { Module } from '@nestjs/common';

import { CampaignController } from '@/campaigns/campaign.controller';

@Module({
  controllers: [CampaignController],
})
export class CampaignModule {}
