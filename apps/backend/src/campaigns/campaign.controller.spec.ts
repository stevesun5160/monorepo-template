import { CampaignController } from '@/campaigns/campaign.controller';

describe('campaignController', () => {
  let controller: CampaignController;

  beforeEach(() => {
    controller = new CampaignController();
  });

  it('不帶 query 時回傳 success 回應且至少包含 3 筆活動', () => {
    const result = controller.findAll();

    expect(result.status).toBe('success');
    expect(result.data.length).toBeGreaterThanOrEqual(3);
  });

  it('帶 q 參數時只回傳名稱包含該字串的活動', () => {
    const result = controller.findAll('Summer');

    expect(result.status).toBe('success');
    expect(result.data.length).toBeGreaterThan(0);
    expect(result.data.every((c) => c.name.toLowerCase().includes('summer'))).toBe(true);
  });

  it('q 參數比對名稱不區分大小寫', () => {
    const lower = controller.findAll('summer');
    const upper = controller.findAll('SUMMER');

    expect(lower.data).toEqual(upper.data);
  });
});
