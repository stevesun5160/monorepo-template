import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';

import { CampaignModule } from '@/campaigns/campaign.module';
import { HealthModule } from '@/health/health.module';
import { UserModule } from '@/user/user.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env'],
    }),
    CampaignModule,
    HealthModule,
    UserModule,
  ],
})
export class AppModule {}
