import { CampaignListResponseSchema } from '@superdsp/api-schemas/campaigns/campaign';
import { queryOptions } from '@tanstack/react-query';

import { sendRequest } from '@/lib/axios';

export function campaignsQueryOptions(q: string) {
  return queryOptions({
    queryKey: ['campaigns', q],
    queryFn: () =>
      sendRequest(
        {
          method: 'get',
          url: '/campaigns',
          params: q ? { q } : undefined,
        },
        { schema: CampaignListResponseSchema },
      ),
  });
}
