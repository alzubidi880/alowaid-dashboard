import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { competitors, marketSignals, pricePoints } from '@/data/mock';
import { Badge, Card, Kpi, PageHeader } from '@/components/ui';
import { ChartFrame, LegendRow, SERIES, axisProps, gridProps, tooltipProps } from '@/components/charts';
import { formatCompact, formatCurrency, formatDate, formatNumber, formatPercent } from '@/lib/format';

const threatTone = { high: 'critical', medium: 'warning', low: 'good' } as const;
const threatLabel = { high: 'مرتفع', medium: 'متوسط', low: 'منخفض' } as const;

const SERIES_KEYS = [
  { key: 'alowaid', label: 'العويد' },
  { key: 'competitorA', label: 'منافس (أ)' },
  { key: 'competitorB', label: 'منافس (ب)' },
  { key: 'competitorC', label: 'منافس (ج)' },
] as const;

export default function Market() {
  const avgIndex = competitors.reduce((s, c) => s + c.priceIndex, 0) / competitors.length;
  const highThreats = competitors.filter((c) => c.threat === 'high').length;
  const positives = marketSignals.filter((s) => s.impact === 'positive').length;

  return (
    <>
      <PageHeader title="مراقبة السوق والمنافسين" subtitle="جميع المنافسين والأسعار والإشارات هنا افتراضية لأغراض العرض فقط." />

      <div className="kpi-grid">
        <Kpi label="منافسون تحت الرصد" value={formatNumber(competitors.length)} hint="افتراضيون" />
        <Kpi label="متوسط مؤشر سعر المنافسين" value={formatPercent(avgIndex, 0)} hint="١٠٠٪ = سعر العويد" />
        <Kpi label="تهديدات مرتفعة" value={formatNumber(highThreats)} />
        <Kpi label="فرص جديدة" value={formatNumber(positives)} hint="من إشارات السوق" />
      </div>

      <div className="grid g-2-1">
        <Card title="مقارنة الأسعار (د.ك)" subtitle="أسعار المنتجات الرئيسية لدى المنافسين">
          <ChartFrame
            caption="مقارنة أسعار العويد بالمنافسين"
            height={340}
            legend={<LegendRow items={SERIES_KEYS.map((s, i) => ({ label: s.label, color: SERIES[i] }))} />}
            table={{ columns: ['المنتج', ...SERIES_KEYS.map((s) => s.label)], rows: pricePoints.map((p) => [p.product, ...SERIES_KEYS.map((s) => formatCurrency(p[s.key]))]) }}
          >
            <ResponsiveContainer>
              <BarChart data={pricePoints} margin={{ top: 10, right: 8, left: 8, bottom: 0 }} barGap={2} barCategoryGap="20%">
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="product" reversed {...axisProps} />
                <YAxis orientation="right" {...axisProps} width={40} tickFormatter={(v) => formatCompact(v)} />
                <Tooltip {...tooltipProps} formatter={(v: number) => formatCurrency(v)} />
                {/* ترتيب عكسي حتى يظهر عمود العويد أقصى اليمين في كل مجموعة (RTL) */}
                {[...SERIES_KEYS].reverse().map((s) => (
                  <Bar key={s.key} dataKey={s.key} name={s.label} fill={SERIES[SERIES_KEYS.indexOf(s)]} radius={[4, 4, 0, 0]} maxBarSize={18} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          </ChartFrame>
        </Card>

        <Card title="إشارات السوق" subtitle="يجمعها وكيل رصد السوق (محاكاة)">
          <ul className="timeline">
            {marketSignals.map((s) => (
              <li key={s.id} data-impact={s.impact}>
                <Badge tone={s.impact === 'positive' ? 'good' : s.impact === 'negative' ? 'serious' : 'neutral'}>
                  {s.impact === 'positive' ? 'فرصة' : s.impact === 'negative' ? 'تهديد' : 'محايد'}
                </Badge>
                <p>{s.title}</p>
                <span className="muted small">{s.source} · {formatDate(s.date)}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card title="ملفات المنافسين">
        <div className="comp-grid">
          {competitors.map((c) => (
            <article key={c.id} className="comp-card">
              <div className="row-between">
                <h3>{c.name}</h3>
                <Badge tone={threatTone[c.threat]}>تهديد {threatLabel[c.threat]}</Badge>
              </div>
              <p className="muted small">{c.segment}</p>
              <dl className="dl">
                <div><dt>مؤشر السعر</dt><dd>{formatPercent(c.priceIndex, 0)}</dd></div>
                <div><dt>التقييم</dt><dd>{formatNumber(c.rating)} ★</dd></div>
                <div><dt>المتابعون</dt><dd>{formatCompact(c.socialFollowers)}</dd></div>
                <div><dt>النمو الشهري</dt><dd>{formatPercent(c.followersGrowth)}</dd></div>
              </dl>
              <p className="last-move"><span className="muted small">آخر تحرك:</span> {c.lastMove}</p>
            </article>
          ))}
        </div>
      </Card>
    </>
  );
}
