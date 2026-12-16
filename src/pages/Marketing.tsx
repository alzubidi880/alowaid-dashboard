import { useMemo, useState, type FormEvent } from 'react';
import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Pause, Play, Plus, Search, X } from 'lucide-react';
import { useStore } from '@/context/store';
import type { Campaign, CampaignStatus, Channel } from '@/data/types';
import { Badge, Card, Kpi, PageHeader, Progress, Segmented, EmptyState } from '@/components/ui';
import { ChartFrame, SERIES, axisProps, gridProps, tooltipProps } from '@/components/charts';
import { budgetUsage, campaignTotals, cpa, ctr, roas } from '@/lib/metrics';
import { formatCompact, formatCurrency, formatMultiplier, formatNumber, formatPercent } from '@/lib/format';
import { campaignStatusLabel, channelLabel } from '@/lib/labels';

const statusTone = { active: 'good', paused: 'warning', scheduled: 'neutral', completed: 'brand' } as const;
type Filter = 'all' | CampaignStatus;

export default function Marketing() {
  const { state, dispatch } = useStore();
  const [filter, setFilter] = useState<Filter>('all');
  const [q, setQ] = useState('');
  const [showForm, setShowForm] = useState(false);

  const totals = campaignTotals(state.campaigns);
  const list = useMemo(
    () => state.campaigns.filter((c) => (filter === 'all' || c.status === filter) && c.name.includes(q.trim())),
    [state.campaigns, filter, q],
  );

  const byChannel = useMemo(() => {
    const map = new Map<Channel, { spent: number; revenue: number }>();
    state.campaigns.forEach((c) => {
      const m = map.get(c.channel) ?? { spent: 0, revenue: 0 };
      map.set(c.channel, { spent: m.spent + c.spent, revenue: m.revenue + c.revenue });
    });
    return [...map.entries()]
      .filter(([, v]) => v.spent > 0)
      .map(([ch, v]) => ({ name: channelLabel[ch], roas: Number(roas(v).toFixed(2)), spent: v.spent }))
      .sort((a, b) => b.roas - a.roas);
  }, [state.campaigns]);

  return (
    <>
      <PageHeader
        title="إدارة التسويق والحملات الإعلانية"
        subtitle="متابعة الميزانيات والعائد على الإنفاق لكل قناة وحملة."
        actions={
          <button className="btn primary" onClick={() => setShowForm(true)}>
            <Plus size={16} aria-hidden /> حملة جديدة
          </button>
        }
      />

      <div className="kpi-grid">
        <Kpi label="إجمالي الميزانيات" value={formatCurrency(totals.budget, true)} hint={`مُنفق ${formatPercent(budgetUsage(totals), 0)}`} />
        <Kpi label="الإيرادات المنسوبة" value={formatCurrency(totals.revenue, true)} />
        <Kpi label="العائد على الإنفاق" value={formatMultiplier(totals.roas, 2)} hint="الإيراد ÷ الإنفاق" />
        <Kpi label="تكلفة التحويل" value={formatCurrency(totals.cpa)} hint={`نسبة النقر ${formatPercent(totals.ctr, 2)}`} />
      </div>

      <Card title="العائد على الإنفاق حسب القناة" subtitle="مرتبة من الأعلى">
          <ChartFrame
            caption="العائد على الإنفاق حسب القناة"
            table={{ columns: ['القناة', 'العائد', 'الإنفاق'], rows: byChannel.map((r) => [r.name, formatMultiplier(r.roas, 2), formatCurrency(r.spent)]) }}
            height={220}
          >
            <ResponsiveContainer>
              <BarChart data={byChannel} layout="vertical" margin={{ top: 4, right: 8, left: 8, bottom: 0 }} barCategoryGap={10}>
                <CartesianGrid {...gridProps} horizontal={false} vertical />
                <XAxis type="number" reversed {...axisProps} tickFormatter={(v) => formatNumber(v)} />
                <YAxis type="category" dataKey="name" orientation="right" {...axisProps} width={72} />
                <Tooltip {...tooltipProps} formatter={(v: number) => [formatMultiplier(v, 2), 'العائد']} />
                <Bar dataKey="roas" radius={[4, 0, 0, 4]} maxBarSize={22}>
                  {byChannel.map((r) => (
                    <Cell key={r.name} fill={r.roas >= 3 ? SERIES[0] : 'var(--text-4)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartFrame>
          <p className="muted small">الأعمدة الخضراء: عائد ٣× أو أكثر. الرمادية: دون الهدف.</p>
        </Card>

        <Card
          title="الحملات"
          actions={
            <div className="toolbar">
              <label className="search">
                <Search size={15} aria-hidden />
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="بحث عن حملة" aria-label="بحث عن حملة" />
              </label>
            </div>
          }
        >
          <Segmented<Filter>
            label="تصفية حسب الحالة"
            value={filter}
            onChange={setFilter}
            options={[{ value: 'all', label: 'الكل' }, ...(['active', 'paused', 'scheduled', 'completed'] as const).map((s) => ({ value: s, label: campaignStatusLabel[s] }))]}
          />
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>الحملة</th>
                  <th>القناة</th>
                  <th>الحالة</th>
                  <th>الميزانية</th>
                  <th>العائد</th>
                  <th>نسبة النقر</th>
                  <th>تكلفة التحويل</th>
                  <th><span className="sr-only">إجراءات</span></th>
                </tr>
              </thead>
              <tbody>
                {list.map((c) => (
                  <tr key={c.id}>
                    <td>
                      <div className="cell-main" style={{ minWidth: 190 }}>{c.name}</div>
                      <div className="muted small">{c.owner}</div>
                    </td>
                    <td>{channelLabel[c.channel]}</td>
                    <td><Badge tone={statusTone[c.status]}>{campaignStatusLabel[c.status]}</Badge></td>
                    <td style={{ minWidth: 130 }}>
                      <div className="small">{formatCompact(c.spent)} / {formatCurrency(c.budget, true)}</div>
                      <Progress value={budgetUsage(c)} tone={budgetUsage(c) > 90 ? 'serious' : 'brand'} label={`استهلاك ميزانية ${c.name}`} />
                    </td>
                    <td className="num">{c.spent ? formatMultiplier(roas(c)) : '—'}</td>
                    <td className="num">{c.impressions ? formatPercent(ctr(c), 2) : '—'}</td>
                    <td className="num">{c.conversions ? formatCurrency(cpa(c)) : '—'}</td>
                    <td>
                      {c.status === 'active' && (
                        <button className="icon-btn" onClick={() => dispatch({ type: 'campaign/setStatus', id: c.id, status: 'paused' })} aria-label={`إيقاف ${c.name}`} title="إيقاف مؤقت">
                          <Pause size={15} />
                        </button>
                      )}
                      {c.status === 'paused' && (
                        <button className="icon-btn" onClick={() => dispatch({ type: 'campaign/setStatus', id: c.id, status: 'active' })} aria-label={`تشغيل ${c.name}`} title="استئناف">
                          <Play size={15} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {list.length === 0 && <EmptyState>لا توجد حملات مطابقة.</EmptyState>}
          </div>
        </Card>

      {showForm && <CampaignForm onClose={() => setShowForm(false)} onSave={(c) => { dispatch({ type: 'campaign/add', campaign: c }); setShowForm(false); }} nextId={state.campaigns.length + 1} />}
    </>
  );
}

function CampaignForm({ onClose, onSave, nextId }: { onClose: () => void; onSave: (c: Campaign) => void; nextId: number }) {
  const [name, setName] = useState('');
  const [channel, setChannel] = useState<Channel>('instagram');
  const [budget, setBudget] = useState('500');
  const [error, setError] = useState('');

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const b = Number(budget);
    if (name.trim().length < 3) return setError('اسم الحملة يجب أن يكون ٣ أحرف على الأقل.');
    if (!Number.isFinite(b) || b <= 0) return setError('أدخل ميزانية صحيحة أكبر من صفر.');
    const today = new Date().toISOString().slice(0, 10);
    onSave({
      id: `CMP-${String(nextId).padStart(3, '0')}`,
      name: `[تجريبي] ${name.trim()}`,
      channel,
      status: 'scheduled',
      budget: b,
      spent: 0,
      impressions: 0,
      clicks: 0,
      conversions: 0,
      revenue: 0,
      startDate: today,
      endDate: today,
      owner: 'مدير النظام',
    });
  };

  return (
    <div className="modal-backdrop" role="presentation" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="cf-title" onClick={(e) => e.stopPropagation()}>
        <div className="card-head">
          <h2 id="cf-title">حملة جديدة (تجريبية)</h2>
          <button className="icon-btn" onClick={onClose} aria-label="إغلاق"><X size={18} /></button>
        </div>
        <form onSubmit={submit} className="form">
          <label>
            اسم الحملة
            <input autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="مثال: عروض العيد" />
          </label>
          <label>
            القناة
            <select value={channel} onChange={(e) => setChannel(e.target.value as Channel)}>
              {(['instagram', 'snapchat', 'tiktok', 'google', 'x', 'email'] as Channel[]).map((c) => (
                <option key={c} value={c}>{channelLabel[c]}</option>
              ))}
            </select>
          </label>
          <label>
            الميزانية (د.ك)
            <input inputMode="numeric" value={budget} onChange={(e) => setBudget(e.target.value)} />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <p className="muted small">تُحفظ الحملة محليًا في المتصفح فقط ولا تُرسل لأي منصة إعلانية. الحد الأدنى للميزانية: {formatCurrency(1)}.</p>
          <div className="form-actions">
            <button type="button" className="btn ghost" onClick={onClose}>إلغاء</button>
            <button type="submit" className="btn primary">حفظ الحملة</button>
          </div>
        </form>
      </div>
    </div>
  );
}
