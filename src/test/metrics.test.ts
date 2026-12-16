import { describe, expect, it } from 'vitest';
import { budgetUsage, campaignTotals, cpa, ctr, daysOfCover, grossMargin, pctChange, roas, safeDiv, salesSummary, stockStatus, suggestedReorder } from '@/lib/metrics';
import { campaigns, monthlySales } from '@/data/mock';

describe('حسابات التسويق', () => {
  it('يحسب العائد على الإنفاق ونسبة النقر وتكلفة التحويل', () => {
    const c = { revenue: 4000, spent: 1000, clicks: 50, impressions: 1000, conversions: 20, budget: 2000 };
    expect(roas(c)).toBe(4);
    expect(ctr(c)).toBe(5);
    expect(cpa(c)).toBe(50);
    expect(budgetUsage(c)).toBe(50);
  });

  it('لا يقسم على صفر', () => {
    expect(safeDiv(5, 0)).toBe(0);
    expect(roas({ revenue: 0, spent: 0 })).toBe(0);
    expect(cpa({ spent: 100, conversions: 0 })).toBe(0);
  });

  it('يجمع إجماليات الحملات بشكل صحيح', () => {
    const t = campaignTotals(campaigns);
    expect(t.budget).toBe(campaigns.reduce((s, c) => s + c.budget, 0));
    expect(t.roas).toBeCloseTo(t.revenue / t.spent);
  });
});

describe('حسابات المخزون', () => {
  it('يصنف حالة المخزون', () => {
    expect(stockStatus({ stock: 0, reorderPoint: 10, monthlySales: 5 })).toBe('out');
    expect(stockStatus({ stock: 5, reorderPoint: 10, monthlySales: 5 })).toBe('low');
    expect(stockStatus({ stock: 30, reorderPoint: 10, monthlySales: 20 })).toBe('ok');
    expect(stockStatus({ stock: 500, reorderPoint: 10, monthlySales: 20 })).toBe('overstock');
  });

  it('يحسب أيام التغطية والكمية المقترحة والهامش', () => {
    expect(daysOfCover({ stock: 50, monthlySales: 150 })).toBe(10);
    expect(daysOfCover({ stock: 50, monthlySales: 0 })).toBe(Infinity);
    expect(suggestedReorder({ stock: 48, monthlySales: 380, reorderPoint: 120 })).toBe(712);
    expect(suggestedReorder({ stock: 1000, monthlySales: 10, reorderPoint: 5 })).toBe(0);
    expect(grossMargin({ price: 200, cost: 50 })).toBe(75);
  });
});

describe('حسابات المبيعات', () => {
  it('يحسب نسبة التغير وملخص المبيعات', () => {
    expect(pctChange(110, 100)).toBeCloseTo(10);
    expect(pctChange(90, 100)).toBeCloseTo(-10);
    const s = salesSummary(monthlySales.slice(0, 2));
    expect(s.revenue).toBe(810000);
    expect(s.orders).toBe(4515);
    expect(s.aov).toBeCloseTo(810000 / 4515);
  });
});
