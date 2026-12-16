// حسابات مؤشرات الأداء — دوال نقية قابلة للاختبار
import type { Campaign, MonthlySales, Product } from '@/data/types';

export const safeDiv = (a: number, b: number): number => (b === 0 ? 0 : a / b);

/** العائد على الإنفاق الإعلاني */
export const roas = (c: Pick<Campaign, 'revenue' | 'spent'>): number => safeDiv(c.revenue, c.spent);

/** نسبة النقر إلى الظهور ٪ */
export const ctr = (c: Pick<Campaign, 'clicks' | 'impressions'>): number => safeDiv(c.clicks, c.impressions) * 100;

/** تكلفة الاستحواذ على عميل */
export const cpa = (c: Pick<Campaign, 'spent' | 'conversions'>): number => safeDiv(c.spent, c.conversions);

/** نسبة استهلاك الميزانية ٪ */
export const budgetUsage = (c: Pick<Campaign, 'spent' | 'budget'>): number => safeDiv(c.spent, c.budget) * 100;

export const campaignTotals = (list: Campaign[]) => {
  const t = list.reduce(
    (acc, c) => ({
      budget: acc.budget + c.budget,
      spent: acc.spent + c.spent,
      revenue: acc.revenue + c.revenue,
      conversions: acc.conversions + c.conversions,
      clicks: acc.clicks + c.clicks,
      impressions: acc.impressions + c.impressions,
    }),
    { budget: 0, spent: 0, revenue: 0, conversions: 0, clicks: 0, impressions: 0 },
  );
  return { ...t, roas: roas(t), ctr: ctr(t), cpa: cpa(t) };
};

export type StockStatus = 'out' | 'low' | 'ok' | 'overstock';

export const stockStatus = (p: Pick<Product, 'stock' | 'reorderPoint' | 'monthlySales'>): StockStatus => {
  if (p.stock <= 0) return 'out';
  if (p.stock < p.reorderPoint) return 'low';
  if (p.monthlySales > 0 && p.stock > p.monthlySales * 4) return 'overstock';
  return 'ok';
};

/** عدد أيام التغطية المتوقعة بناءً على معدل البيع الشهري */
export const daysOfCover = (p: Pick<Product, 'stock' | 'monthlySales'>): number =>
  p.monthlySales <= 0 ? Infinity : Math.floor((p.stock / p.monthlySales) * 30);

/** هامش الربح الإجمالي ٪ */
export const grossMargin = (p: Pick<Product, 'price' | 'cost'>): number => safeDiv(p.price - p.cost, p.price) * 100;

export const inventoryValue = (list: Product[]): number => list.reduce((s, p) => s + p.stock * p.cost, 0);

/** الكمية المقترحة لإعادة الطلب: تغطية شهرين ناقص الموجود */
export const suggestedReorder = (p: Pick<Product, 'stock' | 'monthlySales' | 'reorderPoint'>): number =>
  Math.max(0, Math.ceil(p.monthlySales * 2 - p.stock));

/** نسبة التغير ٪ بين قيمتين */
export const pctChange = (current: number, previous: number): number => safeDiv(current - previous, previous) * 100;

export const salesSummary = (months: MonthlySales[]) => {
  const revenue = months.reduce((s, m) => s + m.revenue, 0);
  const orders = months.reduce((s, m) => s + m.orders, 0);
  const target = months.reduce((s, m) => s + m.target, 0);
  return { revenue, orders, target, aov: safeDiv(revenue, orders), attainment: safeDiv(revenue, target) * 100 };
};
