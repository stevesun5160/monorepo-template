import type { Campaign } from '@superdsp/api-schemas/campaigns/campaign';

import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const statusBadgeClass: Record<Campaign['status'], string> = {
  active: 'bg-green-100 text-green-700 border-green-200',
  paused: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  ended: 'bg-gray-100 text-gray-600 border-gray-200',
};

export function CampaignCard({ campaign }: { campaign: Campaign }) {
  const budget = campaign.budget.toLocaleString('en-US');

  return (
    <Card>
      <CardHeader>
        <CardTitle>{campaign.name}</CardTitle>
        <Badge className={statusBadgeClass[campaign.status]}>{campaign.status}</Badge>
      </CardHeader>
      <CardContent>
        <p>NT$ {budget}</p>
        <p>
          {campaign.startDate} ~ {campaign.endDate}
        </p>
      </CardContent>
    </Card>
  );
}
