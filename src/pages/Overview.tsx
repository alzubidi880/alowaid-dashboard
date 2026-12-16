import { Link } from 'react-router-dom';
import { Area, ComposedChart, CartesianGrid, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Bot, Megaphone, Package, Wallet, ArrowLeft, Sparkles } from 'lucide-react';
import { useStore } from '@/context/store';
import { monthlySales, marketSignals } from '@/data/mock';
import { Card, Kpi, SeverityBadge, Badge, Progress } from '@/components/ui';
import BrandLogo from '@/components/BrandLogo';
import { ChartFrame, LegendRow, SERIES, axisProps, gridProps, tooltipProps } from '@/components/charts';
import { campaignTotals, pctChange, salesSummary, stockStatus } from '@/lib/metrics';
import { formatCompact, formatCurrency, formatMultiplier, formatNumber, formatPercent, monthLabel, formatTime } from '@/lib/format';
import { agentStatusLabel, moduleLabel } from '@/lib/labels';

const statusTone = { running: 'good', idle: 'neutral', paused: 'warning', error: 'critical' } as const;

export default function Overview() {
  const { state } = useStore();
  const ytd = salesSummary(monthlySales);
  const nov = monthlySales[10];
  const oct = monthlySales[9];
  const dec = monthlySales[11];
  const active = state.campaigns.filter((c) => c.status === 'active');
  const mkt = campaignTotals(active);
  const stockIssues = state.products.filter((p) => ['out', 'low'].includes(stockStatus(p)));
  const runningAgents = state.agents.filter((a) => a.status === 'running').length;
  const openAlerts = state.alerts.filter((a) => !a.read);

  const chartData = monthlySales.map((m) => ({ name: monthLabel(m.month), الإيرادات: m.revenue, المستهدف: m.target }));

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <BrandLogo height={84} className="hero-logo" />
        <div className="hero-text">
          <h1 id="hero-title">مرحبًا بك في منظومة العويد الذكية</h1>
          <p>ملخص تنفيذي لأداء الشركة اليوم — جميع الأرقام تجريبية لأغراض العرض.</p>
        </div>
      </section>

      <div className="kpi-grid">
        <Kpi label="إيرادات نوفمبر" value={formatCurrency(nov.revenue, true)} delta={pctChange(nov.revenue, oct.revenue)} hint="مقارنة بأكتوبر" icon={<Wallet size={18} />} />
        <Kpi label="العائد على الإنفاق (حملات نشطة)" value={formatMultiplier(mkt.roas)} hint={`${formatCurrency(mkt.spent, true)} إنفاق`} icon={<Megaphone size={18} />} />
        <Kpi label="منتجات تحتاج إعادة طلب" value={formatNumber(stockIssues.length)} hint={`من أصل ${formatNumber(state.products.length)} منتجات`} icon={<Package size={18} />} />
        <Kpi label="وكلاء يعملون الآن" value={`${formatNumber(runningAgents)} من ${formatNumber(state.agents.length)}`} hint="وكلاء ذكاء اصطناعي (محاكاة)" icon={<Bot size={18} />} />
      </div>

      <div className="grid g-2-1">
        <Card title="الإيرادات الشهرية مقابل المستهدف" subtitle="عام ٢٠٢٦ — ديسمبر حتى منتصف الشهر">
          <ChartFrame
            caption="الإيرادات الشهرية مقابل المستهدف لعام 2026"
            legend={<LegendRow items={[{ label: 'الإيرادات', color: SERIES[0] }, { label: 'المستهدف', color: 'var(--text-3)', dashed: true }]} />}
            table={{ columns: ['الشهر', 'الإيرادات', 'المستهدف'], rows: monthlySales.map((m) => [monthLabel(m.month), formatCurrency(m.revenue), formatCurrency(m.target)]) }}
          >
            <ResponsiveContainer>
              <ComposedChart data={chartData} margin={{ top: 10, right: 8, left: 8, bottom: 0 }}>
                <defs>
                  <linearGradient id="revFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={SERIES[0]} stopOpacity={0.35} />
                    <stop offset="100%" stopColor={SERIES[0]} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid {...gridProps} />
                <XAxis dataKey="name" reversed {...axisProps} interval="preserveStartEnd" />
                <YAxis orientation="right" {...axisProps} tickFormatter={(v) => formatCompact(v)} width={48} />
                <Tooltip {...tooltipProps} formatter={(v: number) => formatCurrency(v)} />
                <Area type="monotone" dataKey="الإيرادات" stroke={SERIES[0]} strokeWidth={2} fill="url(#revFill)" activeDot={{ r: 5, stroke: 'var(--surface-1)', strokeWidth: 2 }} />
                <Line type="monotone" dataKey="المستهدف" stroke="var(--text-3)" strokeWidth={1.5} strokeDasharray="5 4" dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </ChartFrame>
          <div className="stat-row">
            <div><span className="muted small">إجمالي ٢٠٢٦</span><strong>{formatCurrency(ytd.revenue, true)}</strong></div>
            <div><span className="muted small">تحقيق المستهدف</span><strong>{formatPercent(ytd.attainment)}</strong></div>
            <div><span className="muted small">متوسط قيمة الطلب</span><strong>{formatCurrency(ytd.aov)}</strong></div>
            <div><span className="muted small">ديسمبر حتى الآن</span><strong>{formatPercent((dec.revenue / dec.target) * 100, 0)}</strong></div>
          </div>
        </Card>

        <Card title="تنبيهات تحتاج انتباهك" actions={<Link to="/reports" className="link">الكل <ArrowLeft size={14} /></Link>}>
          <ul className="alert-list">
            {openAlerts.slice(0, 5).map((a) => (
              <li key={a.id}>
                <SeverityBadge severity={a.severity} />
                <div>
                  <strong>{a.title}</strong>
                  <span className="muted small">{moduleLabel[a.module]} · {formatTime(a.date)}</span>
                </div>
              </li>
            ))}
            {openAlerts.length === 0 && <li className="muted">لا توجد تنبيهات غير مقروءة 🎉</li>}
          </ul>
        </Card>
      </div>

      <div className="grid g-3">
        <Card title="فريق الوكلاء" actions={<Link to="/agents" className="link">إدارة <ArrowLeft size={14} /></Link>}>
          <ul className="mini-list">
            {state.agents.map((a) => (
              <li key={a.id}>
                <span className="agent-dot" data-status={a.status} aria-hidden />
                <span className="grow">{a.name}</span>
                <Badge tone={statusTone[a.status]}>{agentStatusLabel[a.status]}</Badge>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="الحملات النشطة" actions={<Link to="/marketing" className="link">التفاصيل <ArrowLeft size={14} /></Link>}>
          <ul className="mini-list stacked">
            {active.slice(0, 4).map((c) => (
              <li key={c.id}>
                <div className="row-between">
                  <span className="truncate">{c.name.replace('[تجريبي] ', '')}</span>
                  <span className="muted small">{formatPercent((c.spent / c.budget) * 100, 0)}</span>
                </div>
                <Progress value={(c.spent / c.budget) * 100} label={`استهلاك ميزانية ${c.name}`} />
              </li>
            ))}
          </ul>
        </Card>

        <Card title="إشارات السوق" actions={<Link to="/market" className="link">الرصد <ArrowLeft size={14} /></Link>}>
          <ul className="mini-list stacked">
            {marketSignals.slice(0, 4).map((s) => (
              <li key={s.id} className="signal">
                <Badge tone={s.impact === 'positive' ? 'good' : s.impact === 'negative' ? 'serious' : 'neutral'}>
                  {s.impact === 'positive' ? 'فرصة' : s.impact === 'negative' ? 'تهديد' : 'محايد'}
                </Badge>
                <span>{s.title}</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="insight">
        <div className="insight-body">
          <Sparkles size={22} aria-hidden />
          <div>
            <strong>توصية المنظومة (محاكاة):</strong> ارتفاع البحث عن عسل السدر مع ضغط سعري من منافس تجريبي (أ). يُقترح إعادة تعبئة مخزون «سدر ملكي ٥٠٠ جم» فورًا،
            ونقل جزء من ميزانية حملة الطلح المتوقفة إلى حملة رمضان، وإبراز قيمة «الأصالة والجودة» بدل خفض السعر.
          </div>
        </div>
      </Card>
    </>
  );
}
