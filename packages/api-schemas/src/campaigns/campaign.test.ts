import { describe, expect, it } from 'vitest';

import { CampaignListResponseSchema, CampaignSchema } from './campaign';

const validCampaign = {
  id: '550e8400-e29b-41d4-a716-446655440000',
  name: 'Summer Sale',
  status: 'active',
  budget: 10000,
  startDate: '2026-06-01',
  endDate: '2026-08-31',
};

describe('campaignSchema', () => {
  it('接受合法的活動資料', () => {
    const result = CampaignSchema.safeParse(validCampaign);
    expect(result.success).toBe(true);
  });

  it('拒絕空白名稱', () => {
    const result = CampaignSchema.safeParse({ ...validCampaign, name: '' });
    expect(result.success).toBe(false);
  });

  it('拒絕超過 100 字的名稱', () => {
    const result = CampaignSchema.safeParse({ ...validCampaign, name: 'a'.repeat(101) });
    expect(result.success).toBe(false);
  });

  it('拒絕無效的狀態值', () => {
    const result = CampaignSchema.safeParse({ ...validCampaign, status: 'draft' });
    expect(result.success).toBe(false);
  });

  it('拒絕預算為零', () => {
    const result = CampaignSchema.safeParse({ ...validCampaign, budget: 0 });
    expect(result.success).toBe(false);
  });

  it('拒絕負數預算', () => {
    const result = CampaignSchema.safeParse({ ...validCampaign, budget: -1 });
    expect(result.success).toBe(false);
  });

  it('拒絕格式錯誤的 startDate', () => {
    const result = CampaignSchema.safeParse({ ...validCampaign, startDate: '2026/06/01' });
    expect(result.success).toBe(false);
  });

  it('拒絕格式錯誤的 endDate', () => {
    const result = CampaignSchema.safeParse({ ...validCampaign, endDate: 'not-a-date' });
    expect(result.success).toBe(false);
  });

  it('拒絕缺少 endDate', () => {
    const { endDate: _, ...withoutEndDate } = validCampaign;
    const result = CampaignSchema.safeParse(withoutEndDate);
    expect(result.success).toBe(false);
  });
});

describe('campaignListResponseSchema', () => {
  it('接受包含活動陣列的成功回應', () => {
    const result = CampaignListResponseSchema.safeParse({
      status: 'success',
      data: [validCampaign],
    });
    expect(result.success).toBe(true);
  });

  it('接受錯誤回應格式', () => {
    const result = CampaignListResponseSchema.safeParse({
      status: 'error',
      message: 'Not found',
    });
    expect(result.success).toBe(true);
  });
});
