import type { Campaign } from '@superdsp/api-schemas/campaigns/campaign';

import { render, screen } from '@testing-library/react';

import { CampaignCard } from '@/features/campaigns/components/campaign-card';

const baseCampaign: Campaign = {
  id: '00000000-0000-0000-0000-000000000001',
  name: '測試活動',
  status: 'active',
  budget: 12000,
  startDate: '2025-01-01',
  endDate: '2025-03-31',
};

describe('campaignCard', () => {
  it('顯示活動名稱', () => {
    render(<CampaignCard campaign={baseCampaign} />);
    expect(screen.getByText('測試活動')).toBeInTheDocument();
  });

  it('active 狀態顯示綠色 badge', () => {
    render(<CampaignCard campaign={{ ...baseCampaign, status: 'active' }} />);
    const badge = screen.getByText('active');
    expect(badge).toHaveClass('text-green-700');
  });

  it('paused 狀態顯示黃色 badge', () => {
    render(<CampaignCard campaign={{ ...baseCampaign, status: 'paused' }} />);
    const badge = screen.getByText('paused');
    expect(badge).toHaveClass('text-yellow-700');
  });

  it('ended 狀態顯示灰色 badge', () => {
    render(<CampaignCard campaign={{ ...baseCampaign, status: 'ended' }} />);
    const badge = screen.getByText('ended');
    expect(badge).toHaveClass('text-gray-600');
  });

  it('顯示 NT$ 格式預算', () => {
    render(<CampaignCard campaign={{ ...baseCampaign, budget: 12000 }} />);
    expect(screen.getByText('NT$ 12,000')).toBeInTheDocument();
  });

  it('顯示日期區間', () => {
    render(<CampaignCard campaign={baseCampaign} />);
    expect(screen.getByText('2025-01-01 ~ 2025-03-31')).toBeInTheDocument();
  });
});
