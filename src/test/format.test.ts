import { describe, expect, it } from 'vitest';
import { formatCurrency, formatDate, formatMultiplier, formatNumber, formatPercent, monthLabel } from '@/lib/format';
import { toCsv } from '@/lib/csv';

describe('التنسيق', () => {
  it('يستخدم الأرقام العربية والدينار الكويتي', () => {
    expect(formatNumber(1234567)).toBe('١٬٢٣٤٬٥٦٧');
    expect(formatCurrency(450)).toBe('٤٥٠٫٠٠٠ د.ك');
    expect(formatCurrency(33780)).toBe('٣٣٬٧٨٠ د.ك');
    expect(formatCurrency(33780, true)).toContain('د.ك');
    expect(formatCurrency(33780)).not.toMatch(/[0-9]|ر\.س/);
  });
  it('ينسق النسب والأشهر والتواريخ بالعربية', () => {
    expect(formatPercent(12.34)).toContain('١٢٫٣');
    expect(monthLabel('2026-03')).toBe('مارس');
    expect(formatDate('2026-12-16')).toBe('١٦ ديسمبر ٢٠٢٦');
  });
  it('يعزل المضاعف باتجاه LTR', () => {
    expect(formatMultiplier(4.237)).toBe('\u2066٤٫٢×\u2069');
  });
});

describe('CSV', () => {
  it('يهرب الفواصل وعلامات الاقتباس', () => {
    expect(toCsv([['a', 'b,c'], ['قال "مرحبا"', 1]])).toBe('a,"b,c"\n"قال ""مرحبا""",1');
  });
});
