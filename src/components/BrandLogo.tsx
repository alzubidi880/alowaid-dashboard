import { useEffect, useState } from 'react';
import { LOGO_URL } from '@/brand';

let cached: boolean | null = null;

/**
 * شعار العويد — يُرسم بلون النص الحالي (currentColor) عبر قناع CSS،
 * فيظهر بالأخضر الرسمي على الخلفيات الفاتحة وبالعاجي على الخلفيات الداكنة.
 * إن لم يتوفر ملف الشعار يظهر اسم «العويد» نصًا.
 */
export default function BrandLogo({ height = 40, className = '' }: { height?: number; className?: string }) {
  const [ok, setOk] = useState<boolean | null>(cached);

  useEffect(() => {
    if (cached !== null || typeof Image === 'undefined') return;
    const img = new Image();
    img.onload = () => setOk((cached = true));
    img.onerror = () => setOk((cached = false));
    img.src = LOGO_URL;
  }, []);

  if (ok === false || ok === null) {
    return (
      <span className={`brand-logo-text ${className}`} style={{ fontSize: height * 0.62 }} role="img" aria-label="العويد">
        العويد
      </span>
    );
  }
  return (
    <span
      className={`brand-logo ${className}`}
      role="img"
      aria-label="العويد — ALOWAID since 1991"
      style={{ height, width: height * 2.21, WebkitMaskImage: `url("${LOGO_URL}")`, maskImage: `url("${LOGO_URL}")` }}
    />
  );
}
