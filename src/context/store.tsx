// مخزن الحالة العام — يعتمد على بيانات تجريبية ويحفظ التعديلات محليًا في المتصفح فقط.
import { createContext, useContext, useEffect, useMemo, useReducer, type ReactNode } from 'react';
import * as mock from '@/data/mock';
import type { Agent, AgentLog, AgentStatus, AlertItem, Campaign, CampaignStatus, ContentItem, ContentStage, Product } from '@/data/types';

export interface State {
  campaigns: Campaign[];
  products: Product[];
  contentItems: ContentItem[];
  agents: Agent[];
  agentLogs: AgentLog[];
  alerts: AlertItem[];
}

export type Action =
  | { type: 'campaign/setStatus'; id: string; status: CampaignStatus }
  | { type: 'campaign/add'; campaign: Campaign }
  | { type: 'product/restock'; id: string; qty: number }
  | { type: 'content/move'; id: string; stage: ContentStage }
  | { type: 'content/add'; item: ContentItem }
  | { type: 'agent/setStatus'; id: string; status: AgentStatus; now: string }
  | { type: 'agent/run'; id: string; now: string }
  | { type: 'alert/markRead'; id: string }
  | { type: 'alert/markAllRead' }
  | { type: 'reset' };

export const initialState = (): State => ({
  campaigns: structuredClone(mock.campaigns),
  products: structuredClone(mock.products),
  contentItems: structuredClone(mock.contentItems),
  agents: structuredClone(mock.agents),
  agentLogs: structuredClone(mock.agentLogs),
  alerts: structuredClone(mock.alerts),
});

let logSeq = 1000;
const log = (agentId: string, now: string, message: string, level: AgentLog['level']): AgentLog => ({
  id: `L-${++logSeq}`,
  agentId,
  time: now.slice(11, 16),
  message,
  level,
});

export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'campaign/setStatus':
      return { ...state, campaigns: state.campaigns.map((c) => (c.id === action.id ? { ...c, status: action.status } : c)) };
    case 'campaign/add':
      return { ...state, campaigns: [action.campaign, ...state.campaigns] };
    case 'product/restock':
      return {
        ...state,
        products: state.products.map((p) => (p.id === action.id ? { ...p, stock: p.stock + Math.max(0, action.qty) } : p)),
      };
    case 'content/move':
      return { ...state, contentItems: state.contentItems.map((c) => (c.id === action.id ? { ...c, stage: action.stage } : c)) };
    case 'content/add':
      return { ...state, contentItems: [action.item, ...state.contentItems] };
    case 'agent/setStatus': {
      const agent = state.agents.find((a) => a.id === action.id);
      if (!agent) return state;
      const msg = action.status === 'paused' ? 'أُوقف الوكيل يدويًا بواسطة المدير' : 'استُؤنف تشغيل الوكيل';
      return {
        ...state,
        agents: state.agents.map((a) =>
          a.id === action.id
            ? { ...a, status: action.status, currentTask: action.status === 'paused' ? 'متوقف يدويًا' : 'بانتظار الدورة التالية' }
            : a,
        ),
        agentLogs: [log(action.id, action.now, msg, 'info'), ...state.agentLogs],
      };
    }
    case 'agent/run': {
      const agent = state.agents.find((a) => a.id === action.id);
      if (!agent || agent.status === 'paused') return state;
      return {
        ...state,
        agents: state.agents.map((a) =>
          a.id === action.id
            ? { ...a, status: 'running', tasksToday: a.tasksToday + 1, lastRun: action.now, currentTask: 'تنفيذ دورة يدوية (محاكاة)' }
            : a,
        ),
        agentLogs: [log(action.id, action.now, `تشغيل يدوي لـ ${agent.name} — محاكاة دون اتصال بأنظمة خارجية`, 'success'), ...state.agentLogs],
      };
    }
    case 'alert/markRead':
      return { ...state, alerts: state.alerts.map((a) => (a.id === action.id ? { ...a, read: true } : a)) };
    case 'alert/markAllRead':
      return { ...state, alerts: state.alerts.map((a) => ({ ...a, read: true })) };
    case 'reset':
      return initialState();
    default:
      return state;
  }
}

const STORAGE_KEY = 'alowaid-demo-state-v1';

function load(): State {
  try {
    const raw = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    if (raw) return { ...initialState(), ...(JSON.parse(raw) as Partial<State>) };
  } catch {
    /* تجاهل البيانات التالفة */
  }
  return initialState();
}

const StoreContext = createContext<{ state: State; dispatch: React.Dispatch<Action> } | null>(null);

export function StoreProvider({ children, persist = true }: { children: ReactNode; persist?: boolean }) {
  const [state, dispatch] = useReducer(reducer, undefined, persist ? load : initialState);

  useEffect(() => {
    if (!persist) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* التخزين غير متاح */
    }
  }, [state, persist]);

  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

/** وقت محلي بصيغة ISO دون منطقة زمنية */
export const nowIso = (): string => {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}:00`;
};
