import { useState, type FormEvent } from 'react';
import { ChevronLeft, ChevronRight, Plus, Sparkles } from 'lucide-react';
import { useStore } from '@/context/store';
import type { ContentItem, ContentStage } from '@/data/types';
import { Badge, Card, Kpi, PageHeader } from '@/components/ui';
import { formatDate, formatNumber, formatPercent } from '@/lib/format';
import { channelLabel, contentTypeLabel, stageLabel } from '@/lib/labels';

const STAGES: ContentStage[] = ['idea', 'script', 'production', 'review', 'published'];

export default function Content() {
  const { state, dispatch } = useStore();
  const [title, setTitle] = useState('');
  const items = state.contentItems;
  const today = '2026-12-16';
  const overdue = items.filter((i) => i.stage !== 'published' && i.dueDate < today).length;
  const aiShare = Math.round((items.filter((i) => i.aiAssisted).length / Math.max(1, items.length)) * 100);

  const move = (item: ContentItem, dir: 1 | -1) => {
    const idx = STAGES.indexOf(item.stage) + dir;
    if (idx >= 0 && idx < STAGES.length) dispatch({ type: 'content/move', id: item.id, stage: STAGES[idx] });
  };

  const add = (e: FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 3) return;
    dispatch({
      type: 'content/add',
      item: { id: `CT-${Date.now()}`, title: title.trim(), type: 'reel', channel: 'instagram', stage: 'idea', assignee: 'غير مُسند', dueDate: today, aiAssisted: false },
    });
    setTitle('');
  };

  return (
    <>
      <PageHeader title="إدارة المحتوى والإنتاج الإعلامي" subtitle="خط إنتاج المحتوى من الفكرة إلى النشر — فيديو، صوت، تصوير، ونصوص." />

      <div className="kpi-grid">
        <Kpi label="أعمال قيد التنفيذ" value={formatNumber(items.filter((i) => i.stage !== 'published').length)} />
        <Kpi label="بانتظار المراجعة" value={formatNumber(items.filter((i) => i.stage === 'review').length)} />
        <Kpi label="منشور" value={formatNumber(items.filter((i) => i.stage === 'published').length)} />
        <Kpi label="بمساعدة الذكاء الاصطناعي" value={formatPercent(aiShare, 0)} hint={overdue ? `${formatNumber(overdue)} متأخر` : 'لا يوجد تأخير'} />
      </div>

      <Card
        title="لوحة الإنتاج"
        actions={
          <form onSubmit={add} className="inline-form">
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="فكرة محتوى جديدة…" aria-label="عنوان فكرة محتوى جديدة" />
            <button className="btn primary small" type="submit" disabled={title.trim().length < 3}>
              <Plus size={14} aria-hidden /> إضافة
            </button>
          </form>
        }
      >
        <div className="kanban">
          {STAGES.map((stage) => {
            const col = items.filter((i) => i.stage === stage);
            return (
              <section key={stage} className="kanban-col" aria-label={`مرحلة ${stageLabel[stage]}`}>
                <header>
                  <h3>{stageLabel[stage]}</h3>
                  <span className="count">{formatNumber(col.length)}</span>
                </header>
                {col.map((item) => (
                  <article key={item.id} className="kanban-card">
                    <div className="row-between">
                      <Badge tone="brand" icon={false}>{contentTypeLabel[item.type]}</Badge>
                      {item.aiAssisted && <span className="ai-chip" title="بمساعدة الذكاء الاصطناعي"><Sparkles size={12} aria-hidden /> AI</span>}
                    </div>
                    <h4>{item.title}</h4>
                    <div className="muted small">{channelLabel[item.channel]} · {item.assignee}</div>
                    <div className={`small due ${item.stage !== 'published' && item.dueDate < today ? 'late' : ''}`}>التسليم: {formatDate(item.dueDate)}</div>
                    <div className="kanban-actions">
                      <button className="icon-btn" onClick={() => move(item, -1)} disabled={stage === 'idea'} aria-label={`إرجاع "${item.title}" للمرحلة السابقة`}>
                        <ChevronRight size={16} />
                      </button>
                      <button className="icon-btn" onClick={() => move(item, 1)} disabled={stage === 'published'} aria-label={`نقل "${item.title}" للمرحلة التالية`}>
                        <ChevronLeft size={16} />
                      </button>
                    </div>
                  </article>
                ))}
              </section>
            );
          })}
        </div>
      </Card>
    </>
  );
}
