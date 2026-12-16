import { describe, expect, it } from 'vitest';
import { initialState, reducer } from '@/context/store';

const NOW = '2026-12-16T20:00:00';

describe('مخزن الحالة', () => {
  it('يغير حالة الحملة', () => {
    const s = reducer(initialState(), { type: 'campaign/setStatus', id: 'CMP-001', status: 'paused' });
    expect(s.campaigns.find((c) => c.id === 'CMP-001')?.status).toBe('paused');
  });

  it('يضيف مخزونًا ولا يقبل كمية سالبة', () => {
    let s = reducer(initialState(), { type: 'product/restock', id: 'P-04', qty: 300 });
    expect(s.products.find((p) => p.id === 'P-04')?.stock).toBe(300);
    s = reducer(s, { type: 'product/restock', id: 'P-04', qty: -50 });
    expect(s.products.find((p) => p.id === 'P-04')?.stock).toBe(300);
  });

  it('يوقف الوكيل ويسجل ذلك، ولا يشغّل وكيلًا متوقفًا', () => {
    let s = reducer(initialState(), { type: 'agent/setStatus', id: 'AG-MKT', status: 'paused', now: NOW });
    expect(s.agents.find((a) => a.id === 'AG-MKT')?.status).toBe('paused');
    expect(s.agentLogs[0].agentId).toBe('AG-MKT');
    const before = s;
    s = reducer(s, { type: 'agent/run', id: 'AG-MKT', now: NOW });
    expect(s).toBe(before);
  });

  it('التشغيل اليدوي يزيد عدد المهام', () => {
    const init = initialState();
    const tasks = init.agents.find((a) => a.id === 'AG-INV')!.tasksToday;
    const s = reducer(init, { type: 'agent/run', id: 'AG-INV', now: NOW });
    const agent = s.agents.find((a) => a.id === 'AG-INV')!;
    expect(agent.tasksToday).toBe(tasks + 1);
    expect(agent.status).toBe('running');
  });

  it('يعلّم التنبيهات كمقروءة', () => {
    let s = reducer(initialState(), { type: 'alert/markRead', id: 'A-1' });
    expect(s.alerts.find((a) => a.id === 'A-1')?.read).toBe(true);
    s = reducer(s, { type: 'alert/markAllRead' });
    expect(s.alerts.every((a) => a.read)).toBe(true);
  });

  it('ينقل المحتوى بين المراحل ويعيد الضبط', () => {
    let s = reducer(initialState(), { type: 'content/move', id: 'CT-04', stage: 'script' });
    expect(s.contentItems.find((c) => c.id === 'CT-04')?.stage).toBe('script');
    s = reducer(s, { type: 'reset' });
    expect(s.contentItems.find((c) => c.id === 'CT-04')?.stage).toBe('idea');
  });
});
