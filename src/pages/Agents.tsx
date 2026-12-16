import { useState } from 'react';
import { Pause, Play, Zap, ShieldCheck, Megaphone, TrendingUp, Package, Radar, Clapperboard, FileChartColumn } from 'lucide-react';
import { nowIso, useStore } from '@/context/store';
import type { AgentStatus } from '@/data/types';
import { Badge, Card, Kpi, PageHeader, Progress } from '@/components/ui';
import { digits, formatNumber, formatPercent, formatTime } from '@/lib/format';
import { agentStatusLabel, autonomyLabel } from '@/lib/labels';

const deptIcon = { marketing: Megaphone, sales: TrendingUp, inventory: Package, market: Radar, content: Clapperboard, reports: FileChartColumn } as const;
const statusTone = { running: 'good', idle: 'neutral', paused: 'warning', error: 'critical' } as const;
const levelTone = { info: 'neutral', success: 'good', warning: 'warning', error: 'critical' } as const;
const levelLabel = { info: 'معلومة', success: 'نجاح', warning: 'تحذير', error: 'خطأ' } as const;

export default function Agents() {
  const { state, dispatch } = useStore();
  const [logFilter, setLogFilter] = useState<string>('all');
  const total = state.agents.reduce((s, a) => s + a.tasksToday, 0);
  const avgSuccess = state.agents.reduce((s, a) => s + a.successRate, 0) / state.agents.length;
  const logs = state.agentLogs.filter((l) => logFilter === 'all' || l.agentId === logFilter);
  const nameOf = (id: string) => state.agents.find((a) => a.id === id)?.name ?? id;

  const toggle = (id: string, status: AgentStatus) =>
    dispatch({ type: 'agent/setStatus', id, status: status === 'paused' ? 'idle' : 'paused', now: nowIso() });

  return (
    <>
      <PageHeader
        title="إدارة فريق وكلاء الذكاء الاصطناعي"
        subtitle="مراقبة الوكلاء وصلاحياتهم ومهامهم. كل العمليات هنا محاكاة ولا تتصل بأي نموذج أو نظام خارجي."
      />

      <div className="kpi-grid">
        <Kpi label="الوكلاء" value={formatNumber(state.agents.length)} hint={`${formatNumber(state.agents.filter((a) => a.status === 'running').length)} يعمل الآن`} />
        <Kpi label="مهام اليوم" value={formatNumber(total)} />
        <Kpi label="متوسط نسبة النجاح" value={formatPercent(avgSuccess, 0)} />
        <Kpi label="وكلاء بحاجة لتدخل" value={formatNumber(state.agents.filter((a) => a.status === 'error').length)} hint="حالة خطأ" />
      </div>

      <div className="agent-grid">
        {state.agents.map((a) => (
          <article key={a.id} className={`agent-card status-${a.status}`}>
            <header className="row-between">
              <div className="agent-id">
                <span className="agent-avatar" aria-hidden>{(() => { const Icon = deptIcon[a.department]; return <Icon size={20} />; })()}</span>
                <div>
                  <h3>{a.name}</h3>
                  <span className="muted small">{a.role}</span>
                </div>
              </div>
              <Badge tone={statusTone[a.status]}>{agentStatusLabel[a.status]}</Badge>
            </header>
            <div className="agent-task">
              <span className="muted small">المهمة الحالية</span>
              <p>{a.currentTask}</p>
            </div>
            <dl className="dl three">
              <div><dt>مهام اليوم</dt><dd>{formatNumber(a.tasksToday)}</dd></div>
              <div><dt>آخر تشغيل</dt><dd>{formatTime(a.lastRun)}</dd></div>
              <div><dt>الصلاحية</dt><dd className="small">{autonomyLabel[a.autonomy]}</dd></div>
            </dl>
            <div>
              <div className="row-between small"><span className="muted">نسبة النجاح</span><span>{formatPercent(a.successRate, 0)}</span></div>
              <Progress value={a.successRate} tone={a.successRate >= 90 ? 'good' : a.successRate >= 80 ? 'warning' : 'critical'} label={`نسبة نجاح ${a.name}`} />
            </div>
            <footer className="agent-actions">
              <button className="btn small outline" onClick={() => dispatch({ type: 'agent/run', id: a.id, now: nowIso() })} disabled={a.status === 'paused'}>
                <Zap size={14} aria-hidden /> تشغيل الآن
              </button>
              <button className="btn small ghost" onClick={() => toggle(a.id, a.status)}>
                {a.status === 'paused' ? <><Play size={14} aria-hidden /> استئناف</> : <><Pause size={14} aria-hidden /> إيقاف</>}
              </button>
            </footer>
          </article>
        ))}
      </div>

      <div className="grid g-2-1">
        <Card title="سجل نشاط الوكلاء" actions={
          <select value={logFilter} onChange={(e) => setLogFilter(e.target.value)} aria-label="تصفية السجل حسب الوكيل" className="select">
            <option value="all">كل الوكلاء</option>
            {state.agents.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}
          </select>
        }>
          <ul className="log-list">
            {logs.map((l) => (
              <li key={l.id}>
                <span className="muted small">{digits(l.time)}</span>
                <Badge tone={levelTone[l.level]}>{levelLabel[l.level]}</Badge>
                <div>
                  <strong className="small">{nameOf(l.agentId)}</strong>
                  <p>{l.message}</p>
                </div>
              </li>
            ))}
          </ul>
        </Card>

        <Card title="الحوكمة والصلاحيات">
          <div className="governance">
            <ShieldCheck size={28} aria-hidden />
            <p>كل إجراء له أثر مالي أو خارجي (نشر، شراء، تعديل ميزانية) يتطلب اعتماد المدير قبل التنفيذ.</p>
          </div>
          <ul className="mini-list stacked">
            <li><strong>{autonomyLabel.suggest}</strong><span className="muted small">يقدّم توصيات فقط دون أي تنفيذ.</span></li>
            <li><strong>{autonomyLabel.approve}</strong><span className="muted small">يجهّز الإجراء وينتظر موافقة بشرية.</span></li>
            <li><strong>{autonomyLabel.auto}</strong><span className="muted small">للمهام منخفضة المخاطر مثل الرصد والقراءة.</span></li>
          </ul>
        </Card>
      </div>
    </>
  );
}
