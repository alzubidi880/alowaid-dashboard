// هوية العويد: الخطوط والشعار.
// الملفات نفسها في public/brand/ (مستبعدة من Git لأن المستودع عام والخطوط مرخّصة).
// عند غيابها يعمل التطبيق بخطوط بديلة وشعار نصي.

export const BRAND_BASE = `${import.meta.env.BASE_URL}brand/`;
export const LOGO_URL = `${BRAND_BASE}logo.svg`;

/** لون شعار العويد الرسمي (مستخرج من ملف الشعار) */
export const BRAND_COLOR = '#24504F';

const FACES = [
  // العناوين العريضة: ZAIN (نسخة swashes بإعداد long=0 — حروف نظيفة دون تمطيط)
  { family: 'Alowaid Display', file: 'zain-display.woff2', weight: '400 900' },
  // النص العادي والأرقام: SF Mada
  { family: 'Alowaid Text', file: 'mada-regular.woff2', weight: '400 900' },
  { family: 'Alowaid Text', file: 'mada-light.woff2', weight: '100 300' },
];

export function installBrandFonts(doc: Document = document) {
  if (doc.getElementById('alowaid-fonts')) return;
  const css = FACES.map(
    (f) =>
      `@font-face{font-family:'${f.family}';src:url('${BRAND_BASE}fonts/${f.file}') format('woff2');font-weight:${f.weight};font-display:swap;}`,
  ).join('\n');
  const style = doc.createElement('style');
  style.id = 'alowaid-fonts';
  style.textContent = css;
  doc.head.appendChild(style);
}
