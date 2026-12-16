// أنواع البيانات الأساسية لمنظومة العويد الذكية
// كل الكيانات هنا مصممة لتطابق ما ستعيده واجهة برمجية حقيقية لاحقًا.

export type Severity = 'critical' | 'serious' | 'warning' | 'info';

export type Channel = 'instagram' | 'snapchat' | 'tiktok' | 'google' | 'x' | 'email';

export type CampaignStatus = 'active' | 'paused' | 'scheduled' | 'completed';

export interface Campaign {
  id: string;
  name: string;
  channel: Channel;
  status: CampaignStatus;
  budget: number; // ر.س
  spent: number; // ر.س
  impressions: number;
  clicks: number;
  conversions: number;
  revenue: number; // ر.س
  startDate: string; // ISO
  endDate: string; // ISO
  owner: string;
}

export type SalesChannel = 'store' | 'online' | 'wholesale' | 'marketplace';

export interface MonthlySales {
  month: string; // YYYY-MM
  revenue: number;
  orders: number;
  target: number;
}

export interface Order {
  id: string;
  customer: string;
  city: string;
  channel: SalesChannel;
  total: number;
  items: number;
  status: 'new' | 'processing' | 'shipped' | 'delivered' | 'returned';
  date: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: 'sidr' | 'talh' | 'sumra' | 'mountain' | 'comb' | 'gift' | 'byproduct';
  weightGrams: number;
  price: number;
  cost: number;
  stock: number;
  reorderPoint: number;
  monthlySales: number;
  warehouse: string;
  rating: number;
}

export interface Competitor {
  id: string;
  name: string;
  segment: string;
  priceIndex: number; // 100 = سعر العويد
  rating: number;
  socialFollowers: number;
  followersGrowth: number; // % شهري
  lastMove: string;
  threat: 'high' | 'medium' | 'low';
}

export interface PricePoint {
  product: string;
  alowaid: number;
  competitorA: number;
  competitorB: number;
  competitorC: number;
}

export interface MarketSignal {
  id: string;
  title: string;
  source: string;
  impact: 'positive' | 'negative' | 'neutral';
  date: string;
}

export type ContentStage = 'idea' | 'script' | 'production' | 'review' | 'published';

export interface ContentItem {
  id: string;
  title: string;
  type: 'video' | 'reel' | 'photo' | 'podcast' | 'article' | 'voiceover';
  channel: Channel | 'youtube' | 'website';
  stage: ContentStage;
  assignee: string;
  dueDate: string;
  aiAssisted: boolean;
}

export type AgentStatus = 'running' | 'idle' | 'paused' | 'error';

export interface Agent {
  id: string;
  name: string;
  role: string;
  department: 'marketing' | 'sales' | 'inventory' | 'market' | 'content' | 'reports';
  status: AgentStatus;
  autonomy: 'suggest' | 'approve' | 'auto';
  tasksToday: number;
  successRate: number; // %
  lastRun: string;
  currentTask: string;
  model: string;
}

export interface AgentLog {
  id: string;
  agentId: string;
  time: string;
  message: string;
  level: 'info' | 'success' | 'warning' | 'error';
}

export interface AlertItem {
  id: string;
  title: string;
  description: string;
  severity: Severity;
  module: 'marketing' | 'sales' | 'inventory' | 'market' | 'content' | 'agents';
  date: string;
  read: boolean;
}

export interface Report {
  id: string;
  title: string;
  period: string;
  type: 'daily' | 'weekly' | 'monthly' | 'quarterly';
  generatedBy: string;
  date: string;
  summary: string;
}
