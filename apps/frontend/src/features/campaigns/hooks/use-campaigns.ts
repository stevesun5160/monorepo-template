import { useQuery } from '@tanstack/react-query';

import { campaignsQueryOptions } from '@/features/campaigns/queries/campaigns';

export function useCampaigns(q: string) {
  return useQuery({
    ...campaignsQueryOptions(q),
    select: (response) => (response.status === 'success' ? response.data : undefined),
  });
}
