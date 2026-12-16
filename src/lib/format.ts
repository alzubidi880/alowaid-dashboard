// أدوات التنسيق — أرقام لاتينية مع واجهة عربية لسهولة القراءة في السياق التجاري السعودي
const LOCALE = 'ar-SA-u-nu-latn';

const nf = new Intl.NumberFormat(LOCALE);
const compactNf = new Intl.NumberFormat(LOCALE, { notation: 'compact', maximumFractionDigits: 1 });

export const formatNumber = (n: number): string => nf.format(n);

export const formatCompact = (n: number): string => compactNf.format(n);

export const formatCurrency = (n: number, compact = false): string =>
  `${compact ? formatCompact(n) : nf.format(Math.round(n))} ر.س`;

export const formatPercent = (n: number, digits = 1): string =>
  `${new Intl.NumberFormat(LOCALE, { maximumFractionDigits: digits, minimumFractionDigits: 0 }).format(n)}٪`;

const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

/** "2026-03" → "مارس" */
export const monthLabel = (ym: string): string => {
  const m = Number(ym.split('-')[1]);
  return MONTHS[m - 1] ?? ym;
};

/** "2026-12-16" → "16 ديسمبر 2026" */
export const formatDate = (iso: string): string => {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

export const formatTime = (iso: string): string => iso.slice(11, 16);

/** مضاعف مثل العائد على الإنفاق "4.2×" — معزول باتجاه LTR حتى لا ينقلب داخل نص عربي */
export const formatMultiplier = (n: number, digits = 1): string => `\u2066${n.toFixed(digits)}×\u2069`;
