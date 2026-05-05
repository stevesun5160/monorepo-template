import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { z } from 'zod';

import { CampaignsPage } from '@/features/campaigns/components/campaigns-page';

export const Route = createFileRoute('/campaigns')({
  validateSearch: z.object({
    q: z.string().optional(),
  }),
  component: function CampaignsRoute() {
    const { q } = Route.useSearch();
    const navigate = useNavigate({ from: '/campaigns' });

    function handleSearch(value: string) {
      navigate({
        search: value ? { q: value } : {},
        replace: true,
      });
    }

    return (
      <CampaignsPage
        q={q}
        onSearch={handleSearch}
      />
    );
  },
});
