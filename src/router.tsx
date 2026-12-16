// اختيار نوع التوجيه:
// - الوضع العادي: BrowserRouter (مسارات حقيقية مثل /marketing)
// - وضع المعاينة (artifact): MemoryRouter مع مزامنة اسم القسم في الرابط بصيغة #marketing
//   لأن إطار المعاينة لا يسمح إلا بـ #name بسيط.
import { useEffect, type ReactNode } from 'react';
import { BrowserRouter, MemoryRouter, useLocation, useNavigate } from 'react-router-dom';

export const IS_PREVIEW = import.meta.env.MODE === 'artifact';

/** "/marketing" ↔ "marketing" */
export const pathToHash = (path: string): string => path.replace(/^\/+/, '').split('/')[0] ?? '';
export const hashToPath = (hash: string): string => {
  const name = hash.replace(/^#/, '');
  return /^[a-z0-9-]+$/i.test(name) ? `/${name}` : '/';
};

function HashSync() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const name = pathToHash(location.pathname);
    const target = name ? `#${name}` : '';
    if (window.location.hash !== target) {
      try {
        history.replaceState(null, '', `${window.location.pathname}${window.location.search}${target}`);
      } catch {
        /* قد يرفض الإطار تعديل الرابط — لا يؤثر على عمل التطبيق */
      }
    }
  }, [location.pathname]);

  useEffect(() => {
    const onHash = () => navigate(hashToPath(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [navigate]);

  return null;
}

export function AppRouter({ children }: { children: ReactNode }) {
  if (IS_PREVIEW) {
    return (
      <MemoryRouter initialEntries={[hashToPath(window.location.hash)]}>
        <HashSync />
        {children}
      </MemoryRouter>
    );
  }
  return <BrowserRouter>{children}</BrowserRouter>;
}
