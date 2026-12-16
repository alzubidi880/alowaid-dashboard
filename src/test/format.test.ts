import { describe, expect, it } from 'vitest';
import { formatCurrency, formatDate, formatMultiplier, formatNumber, formatPercent, monthLabel } from '@/lib/format';
import { toCsv } from '@/lib/csv';

describe('التنسيق', () => {
  it('يستخدم أرقامًا لاتينية مع فواصل الآلاف', () => {
    expect(formatNumber(1234567)).toMatch(/1.234.567/);
    expect(formatCurrency(450)).toBe('450 ر.س');
  });
  it('ينسق النسب والأشهر والتواريخ بالعربية', () => {
    expect(formatPercent(12.34)).toContain('12.3');
    expect(monthLabel('2026-03')).toBe('مارس');
    expect(formatDate('2026-12-16')).toBe('16 ديسمبر 2026');
  });
  it('يعزل المضاعف باتجاه LTR', () => {
    expect(formatMultiplier(4.237)).toBe('\u20664.2×\u2069');
  });
});

describe('CSV', () => {
  it('يهرب الفواصل وعلامات الاقتباس', () => {
    expect(toCsv([['a', 'b,c'], ['قال "مرحبا"', 1]])).toBe('a,"b,c"\n"قال ""مرحبا""",1');
  });
});
