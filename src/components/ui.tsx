// مكونات واجهة مشتركة
import type { ReactNode } from 'react';
import { ArrowDownLeft, ArrowUpRight, CircleCheck, Info, OctagonAlert, TriangleAlert, ShieldAlert } from 'lucide-react';
import type { Severity } from '@/data/types';
import { severityLabel } from '@/lib/labels';
import { formatPercent } from '@/lib/format';

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <header className="page-header">
      <div>
        <h1>{title}</h1>
        {subtitle && <p className="muted">{subtitle}</p>}
      </div>
      {actions && <div className="page-actions">{actions}</div>}
    </header>
  );
}

export function Card({ title, subtitle, actions, children, className = '' }: { title?: string; subtitle?: string; actions?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`card ${className}`}>
      {(title || actions) && (
        <div className="card-head">
          <div>
            {title && <h2>{title}</h2>}
            {subtitle && <p className="muted small">{subtitle}</p>}
          </div>
          {actions && <div className="card-actions">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export function Kpi({ label, value, delta, hint, icon }: { label: string; value: string; delta?: number; hint?: string; icon?: ReactNode }) {
  const up = (delta ?? 0) >= 0;
  return (
    <div className="kpi" role="group" aria-label={label}>
      <div className="kpi-top">
        <span className="kpi-label">{label}</span>
        {icon && <span className="kpi-icon" aria-hidden>{icon}</span>}
      </div>
      <div className="kpi-value">{value}</div>
      <div className="kpi-foot">
        {delta !== undefined && (
          <span className={`delta ${up ? 'up' : 'down'}`}>
            {up ? <ArrowUpRight size={14} aria-hidden /> : <ArrowDownLeft size={14} aria-hidden />}
            {formatPercent(Math.abs(delta))}
            <span className="sr-only">{up ? 'ارتفاع' : 'انخفاض'}</span>
          </span>
        )}
        {hint && <span className="muted small">{hint}</span>}
      </div>
    </div>
  );
}

type Tone = 'good' | 'warning' | 'serious' | 'critical' | 'neutral' | 'brand';

const toneIcon: Record<Tone, ReactNode> = {
  good: <CircleCheck size={13} aria-hidden />,
  warning: <TriangleAlert size={13} aria-hidden />,
  serious: <ShieldAlert size={13} aria-hidden />,
  critical: <OctagonAlert size={13} aria-hidden />,
  neutral: <Info size={13} aria-hidden />,
  brand: null,
};

/** شارة حالة — اللون دائمًا مصحوب بأيقونة ونص */
export function Badge({ tone = 'neutral', children, icon = true }: { tone?: Tone; children: ReactNode; icon?: boolean }) {
  return (
    <span className={`badge tone-${tone}`}>
      {icon && toneIcon[tone]}
      {children}
    </span>
  );
}

export const severityTone: Record<Severity, Tone> = { critical: 'critical', serious: 'serious', warning: 'warning', info: 'neutral' };

export function SeverityBadge({ severity }: { severity: Severity }) {
  return <Badge tone={severityTone[severity]}>{severityLabel[severity]}</Badge>;
}

export function Progress({ value, tone = 'brand', label }: { value: number; tone?: Tone; label: string }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <div className="progress" role="progressbar" aria-label={label} aria-valuenow={Math.round(v)} aria-valuemin={0} aria-valuemax={100}>
      <div className={`progress-fill tone-${tone}`} style={{ width: `${v}%` }} />
    </div>
  );
}

export function Segmented<T extends string>({ value, options, onChange, label }: { value: T; options: { value: T; label: string }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="segmented" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={value === o.value} className={value === o.value ? 'active' : ''} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <div className="empty">{children}</div>;
}

/** نافذة تأكيد داخل التطبيق (بديل confirm الذي تمنعه بعض بيئات العرض) */
export function ConfirmDialog({ title, message, confirmLabel = 'تأكيد', onConfirm, onCancel }: { title: string; message: string; confirmLabel?: string; onConfirm: () => void; onCancel: () => void }) {
  return (
    <div className="modal-backdrop" role="presentation" onClick={onCancel} onKeyDown={(e) => e.key === 'Escape' && onCancel()}>
      <div className="modal" role="alertdialog" aria-modal="true" aria-labelledby="cd-title" aria-describedby="cd-msg" onClick={(e) => e.stopPropagation()}>
        <h2 id="cd-title">{title}</h2>
        <p id="cd-msg" className="muted">{message}</p>
        <div className="form-actions">
          <button type="button" className="btn ghost" onClick={onCancel} autoFocus>إلغاء</button>
          <button type="button" className="btn primary" onClick={onConfirm}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  );
}
