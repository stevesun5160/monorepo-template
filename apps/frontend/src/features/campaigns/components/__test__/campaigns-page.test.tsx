import type { Campaign } from '@superdsp/api-schemas/campaigns/campaign';

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { vi } from 'vitest';

import { CampaignsPage } from '@/features/campaigns/components/campaigns-page';
import { sendRequest } from '@/lib/axios';

vi.mock('@/lib/axios', () => ({
  sendRequest: vi.fn(),
}));

const mockSendRequest = vi.mocked(sendRequest);

function wrapper({ children }: { children: React.ReactNode }) {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

const mockCampaigns: Campaign[] = [
  {
    id: '00000000-0000-0000-0000-000000000001',
    name: '春季促銷',
    status: 'active',
    budget: 50000,
    startDate: '2025-03-01',
    endDate: '2025-03-31',
  },
];

describe('campaignsPage', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('載入中顯示 skeleton', () => {
    mockSendRequest.mockReturnValue(new Promise(() => {}));
    render(<CampaignsPage />, { wrapper });
    expect(screen.getAllByTestId('campaign-skeleton').length).toBeGreaterThan(0);
  });

  it('aPI 錯誤顯示「載入失敗，請稍後再試」', async () => {
    mockSendRequest.mockRejectedValue(new Error('network error'));
    render(<CampaignsPage />, { wrapper });
    await waitFor(() => {
      expect(screen.getByText('載入失敗，請稍後再試')).toBeInTheDocument();
    });
  });

  it('回傳空陣列顯示空狀態提示', async () => {
    mockSendRequest.mockResolvedValue({ status: 'success', data: [] });
    render(<CampaignsPage />, { wrapper });
    await waitFor(() => {
      expect(screen.getByText('目前沒有任何活動')).toBeInTheDocument();
    });
  });

  it('回傳資料顯示活動卡片', async () => {
    mockSendRequest.mockResolvedValue({ status: 'success', data: mockCampaigns });
    render(<CampaignsPage />, { wrapper });
    await waitFor(() => {
      expect(screen.getByText('春季促銷')).toBeInTheDocument();
    });
  });
});

describe('campaignsPage 搜尋', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mockSendRequest.mockReturnValue(new Promise(() => {}));
  });

  it('顯示搜尋輸入框', () => {
    render(<CampaignsPage />, { wrapper });
    expect(screen.getByRole('searchbox')).toBeInTheDocument();
  });

  it('q prop 預填搜尋框', () => {
    render(<CampaignsPage q="春季" />, { wrapper });
    expect(screen.getByRole('searchbox')).toHaveValue('春季');
  });

  it('輸入後呼叫 onSearch', () => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    render(<CampaignsPage onSearch={onSearch} />, { wrapper });

    fireEvent.change(screen.getByRole('searchbox'), { target: { value: '促銷' } });
    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(onSearch).toHaveBeenCalledWith('促銷');
    vi.useRealTimers();
  });

  it('清空搜尋框呼叫 onSearch 空字串', () => {
    vi.useFakeTimers();
    const onSearch = vi.fn();
    render(
      <CampaignsPage
        q="春季"
        onSearch={onSearch}
      />,
      { wrapper },
    );

    fireEvent.change(screen.getByRole('searchbox'), { target: { value: '' } });
    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(onSearch).toHaveBeenCalledWith('');
    vi.useRealTimers();
  });

  it('有 q 且結果空時顯示無結果訊息', async () => {
    vi.useRealTimers();
    mockSendRequest.mockResolvedValue({ status: 'success', data: [] });
    render(<CampaignsPage q="不存在" />, { wrapper });
    await waitFor(() => {
      expect(screen.getByText('找不到含有「不存在」的廣告活動')).toBeInTheDocument();
    });
  });
});
