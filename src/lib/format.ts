// أدوات التنسيق — الدينار الكويتي والأرقام العربية المشرقية (٠١٢٣…)
// لتغيير نظام الأرقام إلى اللاتيني (0123) غيّر DIGITS إلى 'latn' فقط.
export const DIGITS: 'arab' | 'latn' = 'arab';
const LOCALE = `ar-KW-u-nu-${DIGITS}`;

export const CURRENCY = 'د.ك';

const nf = new Intl.NumberFormat(LOCALE);
const compactNf = new Intl.NumberFormat(LOCALE, { notation: 'compact', maximumFractionDigits: 1 });
const fils = new Intl.NumberFormat(LOCALE, { minimumFractionDigits: 3, maximumFractionDigits: 3 });

const AR = '٠١٢٣٤٥٦٧٨٩';
/** يحوّل الأرقام اللاتينية داخل نص (تاريخ، وقت، عدد) إلى النظام المعتمد */
export const digits = (v: string | number): string => {
  const s = String(v);
  return DIGITS === 'arab' ? s.replace(/[0-9]/g, (d) => AR[Number(d)]) : s;
};

export const formatNumber = (n: number): string => nf.format(n);

export const formatCompact = (n: number): string => compactNf.format(n);

/**
 * المبالغ بالدينار الكويتي:
 * - أقل من ١٬٠٠٠ د.ك: ثلاث خانات عشرية (الفلس) مثل ٣٧٫٠٠٠ د.ك
 * - ١٬٠٠٠ فأكثر: عدد صحيح مثل ٣٣٬٧٨٠ د.ك
 * - compact: مختصر مثل ٣٣٫٨ ألف د.ك
 */
export const formatCurrency = (n: number, compact = false): string => {
  if (compact && Math.abs(n) >= 1000) return `${formatCompact(n)} ${CURRENCY}`;
  return `${Math.abs(n) < 1000 ? fils.format(n) : nf.format(Math.round(n))} ${CURRENCY}`;
};

export const formatPercent = (n: number, digitsCount = 1): string =>
  new Intl.NumberFormat(LOCALE, { style: 'percent', maximumFractionDigits: digitsCount, minimumFractionDigits: 0 }).format(n / 100);

const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

/** "2026-03" → "مارس" */
export const monthLabel = (ym: string): string => {
  const m = Number(ym.split('-')[1]);
  return MONTHS[m - 1] ?? ym;
};

/** "2026-12-16" → "١٦ ديسمبر ٢٠٢٦" */
export const formatDate = (iso: string): string => {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return digits(`${d} ${MONTHS[m - 1]} ${y}`);
};

export const formatTime = (iso: string): string => digits(iso.slice(11, 16));

/** مضاعف مثل العائد على الإنفاق "٤٫٢×" — معزول حتى لا ينقلب داخل نص عربي */
export const formatMultiplier = (n: number, d = 1): string =>
  `\u2066${new Intl.NumberFormat(LOCALE, { minimumFractionDigits: d, maximumFractionDigits: d }).format(n)}×\u2069`;
