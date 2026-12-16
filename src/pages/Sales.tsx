import { useState } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useStore } from '@/context/store';
import { monthlySales, orders, salesByChannel, salesByRegion } from '@/data/mock';
import { Badge, Card, Kpi, PageHeader, Segmented } from '@/components/ui';
import { ChartFrame, LegendRow, SERIES, axisProps, gridProps, tooltipProps } from '@/components/charts';
import { pctChange, salesSummary } from '@/lib/metrics';
import { formatCompact, formatCurrency, formatDate, formatNumber, formatPercent, monthLabel } from '@/lib/format';
import { orderStatusLabel, salesChannelLabel } from '@/lib/labels';

type Range = '3' | '6' | '12';
const orderTone = { new: 'neutral', processing: 'warning', shipped: 'brand', delivered: 'good', returned: 'critical' } as const;

export default function Sales() {
  const { state } = useStore();
  const [range, setRange] = useState<Range>('12');
  const months = monthlySales.slice(-Number(range));
  // الفترة المكتملة: نستبعد ديسمبر (الشهر الجاري) من المقارنات
  const complete = months.filter((m) => m.month !== '2026-12');
  const s = salesSummary(complete);
  const allComplete = monthlySales.filter((m) => m.month !== '2026-12');
  const k = complete.length;
  const prevWindow = allComplete.slice(Math.max(0, allComplete.length - 2 * k), allComplete.length - k);
  const channelTotal = salesByChannel.reduce((a, c) => a + c.value, 0);

  const topProducts = [...state.products]
    .map((p) => ({ name: p.name.replace(' (تجريبي)', ''), revenue: p.price * p.monthlySales }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);

  const data = months.map((m) => ({ name: monthLabel(m.month), الإيرادات: m.revenue, partial: m.month === '2026-12' }));

  return (
    <>
      <PageHeader
        title="إدارة المبيعات وتحليل الأداء"
        subtitle="الإيرادات والطلبات والقنوات والمناطق — بيانات تجريبية."
        actions={<Segmented<Range> label="الفترة الزمنية" value={range} onChange={setRange} options={[{ value: '3', label: '٣ أشهر' }, { value: '6', label: '٦ أشهر' }, { value: '12', label: '١٢ شهرًا' }]} />}
      />

      <div className="kpi-grid">
        <Kpi label="الإيرادات (أشهر مكتملة)" value={formatCurrency(s.revenue, true)} delta={prevWindow.length === complete.length ? pctChange(s.revenue, salesSummary(prevWindow).revenue) : undefined} hint={`${formatNumber(complete.length)} أشهر`} />
        <Kpi label="عدد الطلبات" value={formatNumber(s.orders)} />
        <Kpi label="متوسط قيمة الطلب" value={formatCurrency(s.aov)} />
        <Kpi label="تحقيق المستهدف" value={formatPercent(s.attainment)} hint={`المستهدف ${formatCurrency(s.target, true)}`} />
      </div>

      <div className="grid g-2-1">
        <Card title="الإيرادات الشهرية" subtitle="العمود الأفتح: ديسمبر (شهر غير مكتمل)">
          <ChartFrame
            caption="الإيرادات الشهرية"
            legend={<LegendRow items={[{ label: 'شهر مكتمل', color: SERIES[0] }, { label: 'الشهر الجاري', color: 'rgba(0,138,124,.4)' }]} />}
            table={{ columns: ['الشهر', 'الإيرادات', 'الطلبات', 'المستهدف'], rows: months.map((m) => [monthLabel(m.month), formatCurrency(m.revenue), formatNumber(m.orders), formatCurrency(m.target)]) }}
          >
            <ResponsiveContainer>
              <BarChart data={data} margin={{ top: 10, right: 8, left: 8, bottom: 0 }} barCategoryGap="22%">
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="name" reversed {...axisProps} interval={0} angle={range === '12' ? -35 : 0} textAnchor={range === '12' ? 'end' : 'middle'} height={range === '12' ? 48 : 24} />
                <YAxis orientation="right" {...axisProps} tickFormatter={(v) => formatCompact(v)} width={48} />
                <Tooltip {...tooltipProps} formatter={(v: number) => formatCurrency(v)} />
                <Bar dataKey="الإيرادات" radius={[4, 4, 0, 0]} maxBarSize={36}>
                  {data.map((d) => (
                    <Cell key={d.name} fill={SERIES[0]} fillOpacity={d.partial ? 0.4 : 1} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartFrame>
        </Card>

        <Card title="المبيعات حسب القناة" subtitle="منذ بداية العام">
          <ul className="bars-list">
            {salesByChannel.map((c, i) => (
              <li key={c.key}>
                <div className="row-between">
                  <span><span className="swatch" style={{ background: SERIES[i] }} aria-hidden /> {c.channel}</span>
                  <strong>{formatPercent((c.value / channelTotal) * 100, 0)}</strong>
                </div>
                <div className="hbar"><span style={{ width: `${(c.value / channelTotal) * 100}%`, background: SERIES[i] }} /></div>
                <span className="muted small">{formatCurrency(c.value, true)}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid g-2">
        <Card title="المبيعات حسب المنطقة">
          <ChartFrame caption="المبيعات حسب المنطقة" table={{ columns: ['المنطقة', 'المبيعات'], rows: salesByRegion.map((r) => [r.region, formatCurrency(r.value)]) }} height={240}>
            <ResponsiveContainer>
              <BarChart data={salesByRegion} layout="vertical" margin={{ top: 0, right: 8, left: 8, bottom: 0 }}>
                <CartesianGrid {...gridProps} horizontal={false} vertical />
                <XAxis type="number" reversed {...axisProps} tickFormatter={(v) => formatCompact(v)} />
                <YAxis type="category" dataKey="region" orientation="right" {...axisProps} width={64} />
                <Tooltip {...tooltipProps} formatter={(v: number) => [formatCurrency(v), 'المبيعات']} />
                <Bar dataKey="value" fill={SERIES[1]} radius={[4, 0, 0, 4]} maxBarSize={18} />
              </BarChart>
            </ResponsiveContainer>
          </ChartFrame>
        </Card>

        <Card title="الأعلى مبيعًا (تقدير شهري)">
          <ol className="rank-list">
            {topProducts.map((p, i) => (
              <li key={p.name}>
                <span className="rank">{formatNumber(i + 1)}</span>
                <span className="grow">{p.name}</span>
                <strong>{formatCurrency(p.revenue, true)}</strong>
              </li>
            ))}
          </ol>
        </Card>
      </div>

      <Card title="أحدث الطلبات">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>رقم الطلب</th><th>العميل</th><th>المدينة</th><th>القناة</th><th>القطع</th><th>الإجمالي</th><th>الحالة</th><th>التاريخ</th></tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td className="mono">{o.id}</td>
                  <td>{o.customer}</td>
                  <td>{o.city}</td>
                  <td>{salesChannelLabel[o.channel]}</td>
                  <td className="num">{formatNumber(o.items)}</td>
                  <td className="num">{formatCurrency(o.total)}</td>
                  <td><Badge tone={orderTone[o.status]}>{orderStatusLabel[o.status]}</Badge></td>
                  <td className="muted">{formatDate(o.date)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  );
}
