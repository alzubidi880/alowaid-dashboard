// غلاف الرسوم البيانية: ألوان الهوية + تلميح عربي + عرض جدولي بديل لإمكانية الوصول
import { useState, type ReactNode } from 'react';
import { ChartColumn, Table } from 'lucide-react';

/** لوحة فئوية مُتحقق منها لتمييز عمى الألوان على السطح الداكن (#1c1813) */
export const SERIES = ['#c8902c', '#00a888', '#9887ef', '#e24d8b', '#338ced'] as const;

export const axisProps = {
  tick: { fill: 'var(--text-3)', fontSize: 12, fontFamily: 'inherit' },
  axisLine: false,
  tickLine: false,
} as const;

export const gridProps = { stroke: 'var(--line)', strokeDasharray: '0', vertical: false } as const;

export const tooltipProps = {
  cursor: { fill: 'rgba(217,164,65,0.06)', stroke: 'var(--gold-2)', strokeWidth: 1 },
  contentStyle: {
    background: 'var(--surface-3)',
    border: '1px solid var(--line-strong)',
    borderRadius: 12,
    color: 'var(--text-1)',
    direction: 'rtl' as const,
    fontFamily: 'inherit',
    boxShadow: '0 12px 32px rgba(0,0,0,.45)',
  },
  labelStyle: { color: 'var(--text-2)', marginBottom: 4 },
  itemStyle: { color: 'var(--text-1)', padding: 0 },
};

export function LegendRow({ items }: { items: { label: string; color: string; dashed?: boolean }[] }) {
  return (
    <ul className="legend" aria-label="مفتاح الرسم">
      {items.map((i) => (
        <li key={i.label}>
          <span className={`legend-swatch ${i.dashed ? 'dashed' : ''}`} style={{ ['--c' as string]: i.color }} aria-hidden />
          {i.label}
        </li>
      ))}
    </ul>
  );
}

export interface TableSpec {
  columns: string[];
  rows: (string | number)[][];
}

/** حاوية رسم مع زر تبديل إلى عرض جدولي */
export function ChartFrame({ children, table, height = 280, legend, caption }: { children: ReactNode; table: TableSpec; height?: number; legend?: ReactNode; caption: string }) {
  const [view, setView] = useState<'chart' | 'table'>('chart');
  return (
    <figure className="chart-frame">
      <div className="chart-toolbar">
        {legend ?? <span />}
        <button
          type="button"
          className="icon-btn"
          onClick={() => setView(view === 'chart' ? 'table' : 'chart')}
          aria-label={view === 'chart' ? 'عرض كجدول' : 'عرض كرسم'}
          title={view === 'chart' ? 'عرض كجدول' : 'عرض كرسم'}
        >
          {view === 'chart' ? <Table size={16} /> : <ChartColumn size={16} />}
        </button>
      </div>
      {view === 'chart' ? (
        <div style={{ height }} className="chart-body" dir="ltr">
          {children}
        </div>
      ) : (
        <div className="table-wrap" style={{ maxHeight: height + 20 }}>
          <table className="table compact">
            <caption className="sr-only">{caption}</caption>
            <thead>
              <tr>{table.columns.map((c) => <th key={c}>{c}</th>)}</tr>
            </thead>
            <tbody>
              {table.rows.map((r, i) => (
                <tr key={i}>{r.map((v, j) => <td key={j}>{v}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <figcaption className="sr-only">{caption}</figcaption>
    </figure>
  );
}
