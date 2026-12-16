import { useEffect, useState } from 'react';
import { NavLink, Outlet, useLocation, Link } from 'react-router-dom';
import { Bell, Bot, Clapperboard, FileChartColumn, LayoutDashboard, Megaphone, Menu, Package, Radar, RotateCcw, TrendingUp, X, FlaskConical } from 'lucide-react';
import { useStore } from '@/context/store';
import { DEMO_LABEL } from '@/data/mock';
import { ConfirmDialog } from '@/components/ui';

export const NAV = [
  { to: '/', label: 'نظرة عامة', icon: LayoutDashboard },
  { to: '/marketing', label: 'التسويق والحملات', icon: Megaphone },
  { to: '/sales', label: 'المبيعات والأداء', icon: TrendingUp },
  { to: '/products', label: 'المنتجات والمخزون', icon: Package },
  { to: '/market', label: 'السوق والمنافسون', icon: Radar },
  { to: '/content', label: 'المحتوى والإنتاج', icon: Clapperboard },
  { to: '/agents', label: 'وكلاء الذكاء الاصطناعي', icon: Bot },
  { to: '/reports', label: 'التقارير والتنبيهات', icon: FileChartColumn },
] as const;

function Logo() {
  return (
    <div className="logo">
      <svg viewBox="0 0 64 64" width="38" height="38" aria-hidden>
        <defs>
          <linearGradient id="lg" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#f3cf7a" />
            <stop offset="1" stopColor="#b47a1f" />
          </linearGradient>
        </defs>
        <path d="M32 6l22 12.7v26.6L32 58 10 45.3V18.7z" fill="none" stroke="url(#lg)" strokeWidth="3.5" />
        <path d="M32 20l10.4 6v12L32 44l-10.4-6V26z" fill="url(#lg)" />
      </svg>
      <div>
        <strong>العويد</strong>
        <span>المنظومة الذكية</span>
      </div>
    </div>
  );
}

export default function Layout() {
  const [open, setOpen] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const { state, dispatch } = useStore();
  const location = useLocation();
  const unread = state.alerts.filter((a) => !a.read).length;
  const current = NAV.find((n) => (n.to === '/' ? location.pathname === '/' : location.pathname.startsWith(n.to)));

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    document.title = `${current?.label ?? 'لوحة التحكم'} — منظومة العويد الذكية`;
  }, [current]);

  return (
    <div className={`shell ${open ? 'nav-open' : ''}`}>
      <a href="#main" className="skip-link">تخطَّ إلى المحتوى</a>
      <aside className="sidebar" aria-label="القائمة الرئيسية">
        <div className="sidebar-head">
          <Logo />
          <button className="icon-btn only-mobile" onClick={() => setOpen(false)} aria-label="إغلاق القائمة">
            <X size={18} />
          </button>
        </div>
        <nav>
          {NAV.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={() => setOpen(false)} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon size={18} aria-hidden />
              <span>{label}</span>
              {to === '/reports' && unread > 0 && <span className="nav-count" aria-label={`${unread} تنبيهات غير مقروءة`}>{unread}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="demo-note">
            <FlaskConical size={16} aria-hidden />
            <div>
              <strong>وضع العرض التجريبي</strong>
              <span>لا يوجد اتصال بأي نظام خارجي.</span>
            </div>
          </div>
          <button
            className="btn ghost small full"
            onClick={() => setConfirmReset(true)}
          >
            <RotateCcw size={14} aria-hidden /> إعادة ضبط البيانات
          </button>
        </div>
      </aside>
      <div className="backdrop" onClick={() => setOpen(false)} aria-hidden />

      <div className="main-col">
        <header className="topbar">
          <button className="icon-btn only-mobile" onClick={() => setOpen(true)} aria-label="فتح القائمة" aria-expanded={open}>
            <Menu size={20} />
          </button>
          <div className="topbar-title">
            <span className="muted small">منظومة العويد الذكية</span>
            <strong>{current?.label}</strong>
          </div>
          <div className="topbar-end">
            <span className="demo-pill" title="جميع الأرقام والأسماء وهمية">{DEMO_LABEL}</span>
            <Link to="/reports" onClick={() => setOpen(false)} className="icon-btn bell" aria-label={`التنبيهات (${unread} غير مقروءة)`}>
              <Bell size={18} />
              {unread > 0 && <span className="dot" />}
            </Link>
            <div className="avatar" aria-label="المستخدم: مدير النظام (تجريبي)" title="مدير النظام (تجريبي)">م</div>
          </div>
        </header>
        <main id="main" className="content" tabIndex={-1}>
          <Outlet />
        </main>
        {confirmReset && (
          <ConfirmDialog
            title="إعادة ضبط البيانات"
            message="ستعود جميع البيانات التجريبية إلى حالتها الأصلية وتُلغى التعديلات التي أجريتها في هذا المتصفح."
            confirmLabel="إعادة الضبط"
            onConfirm={() => {
              dispatch({ type: 'reset' });
              setConfirmReset(false);
            }}
            onCancel={() => setConfirmReset(false)}
          />
        )}
      </div>
    </div>
  );
}
