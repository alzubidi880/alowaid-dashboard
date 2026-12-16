import { useState } from 'react';
import { CheckCheck, Download, FileText, Check, Copy } from 'lucide-react';
import { useStore } from '@/context/store';
import { campaigns, monthlySales, products, reports } from '@/data/mock';
import type { Severity } from '@/data/types';
import { Badge, Card, Kpi, PageHeader, Segmented, SeverityBadge, EmptyState } from '@/components/ui';
import { copyCsv, downloadCsv } from '@/lib/csv';
import { IS_PREVIEW } from '@/router';
import { formatDate, formatNumber, formatTime, monthLabel } from '@/lib/format';
import { moduleLabel, severityLabel } from '@/lib/labels';
import { roas, stockStatus } from '@/lib/metrics';

type Filter = 'all' | 'unread' | Severity;
const typeLabel = { daily: 'يومي', weekly: 'أسبوعي', monthly: 'شهري', quarterly: 'ربع سنوي' } as const;

const datasets: Record<string, { file: string; rows: () => (string | number)[][] }> = {
  'R-1': { file: 'demo-sales.csv', rows: () => [['الشهر', 'الإيرادات', 'الطلبات', 'المستهدف'], ...monthlySales.map((m) => [monthLabel(m.month), m.revenue, m.orders, m.target])] },
  'R-2': { file: 'demo-campaigns.csv', rows: () => [['الحملة', 'الإنفاق', 'الإيرادات', 'العائد'], ...campaigns.map((c) => [c.name, c.spent, c.revenue, roas(c).toFixed(2)])] },
  'R-3': { file: 'demo-inventory.csv', rows: () => [['الرمز', 'المنتج', 'المخزون', 'الحالة'], ...products.map((p) => [p.sku, p.name, p.stock, stockStatus(p)])] },
};

export default function Reports() {
  const { state, dispatch } = useStore();
  const [filter, setFilter] = useState<Filter>('all');
  const [copied, setCopied] = useState<{ id: string; ok: boolean } | null>(null);
  const list = state.alerts.filter((a) => (filter === 'all' ? true : filter === 'unread' ? !a.read : a.severity === filter));
  const unread = state.alerts.filter((a) => !a.read).length;
  const bySev = (s: Severity) => state.alerts.filter((a) => a.severity === s && !a.read).length;

  return (
    <>
      <PageHeader title="التقارير والتنبيهات الإدارية" subtitle="مركز التنبيهات والتقارير الدورية التي يعدّها الوكلاء." />

      <div className="kpi-grid">
        <Kpi label="تنبيهات غير مقروءة" value={formatNumber(unread)} />
        <Kpi label="حرجة" value={formatNumber(bySev('critical'))} />
        <Kpi label="مرتفعة" value={formatNumber(bySev('serious'))} />
        <Kpi label="تقارير متاحة" value={formatNumber(reports.length)} />
      </div>

      <div className="grid g-2-1">
        <Card
          title="مركز التنبيهات"
          actions={
            <button className="btn small ghost" onClick={() => dispatch({ type: 'alert/markAllRead' })} disabled={unread === 0}>
              <CheckCheck size={14} aria-hidden /> تعليم الكل كمقروء
            </button>
          }
        >
          <Segmented<Filter>
            label="تصفية التنبيهات"
            value={filter}
            onChange={setFilter}
            options={[
              { value: 'all', label: 'الكل' },
              { value: 'unread', label: `غير مقروء (${formatNumber(unread)})` },
              ...(['critical', 'serious', 'warning', 'info'] as const).map((s) => ({ value: s, label: severityLabel[s] })),
            ]}
          />
          <ul className="alert-feed">
            {list.map((a) => (
              <li key={a.id} className={a.read ? 'read' : ''} data-severity={a.severity}>
                <SeverityBadge severity={a.severity} />
                <div className="grow">
                  <strong>{a.title}</strong>
                  <p className="muted">{a.description}</p>
                  <span className="muted small">{moduleLabel[a.module]} · {formatDate(a.date)} {formatTime(a.date)}</span>
                </div>
                {!a.read && (
                  <button className="icon-btn" onClick={() => dispatch({ type: 'alert/markRead', id: a.id })} aria-label={`تعليم "${a.title}" كمقروء`} title="تعليم كمقروء">
                    <Check size={16} />
                  </button>
                )}
              </li>
            ))}
          </ul>
          {list.length === 0 && <EmptyState>لا توجد تنبيهات في هذا التصنيف.</EmptyState>}
        </Card>

        <Card title="التقارير الدورية">
          <ul className="report-list">
            {reports.map((r) => (
              <li key={r.id}>
                <FileText size={20} aria-hidden className="brand-ink" />
                <div className="grow">
                  <div className="row-between">
                    <strong>{r.title}</strong>
                    <Badge tone="brand" icon={false}>{typeLabel[r.type]}</Badge>
                  </div>
                  <p className="muted small">{r.period} · {r.generatedBy}</p>
                  <p className="small">{r.summary}</p>
                  {datasets[r.id] && (
                    <div className="btn-row">
                      {!IS_PREVIEW && (
                        <button className="btn small outline" onClick={() => downloadCsv(datasets[r.id].file, datasets[r.id].rows())}>
                          <Download size={14} aria-hidden /> تنزيل CSV
                        </button>
                      )}
                      <button
                        className="btn small ghost"
                        onClick={async () => setCopied({ id: r.id, ok: await copyCsv(datasets[r.id].rows()) })}
                      >
                        <Copy size={14} aria-hidden /> نسخ البيانات
                      </button>
                      {copied?.id === r.id && (
                        <span className={`small ${copied.ok ? 'ok-text' : 'err-text'}`} role="status">
                          {copied.ok ? 'تم النسخ ✓' : 'تعذّر النسخ في هذا المتصفح'}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
