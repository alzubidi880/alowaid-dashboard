// قواميس المسميات العربية للحالات والقنوات
import type { AgentStatus, CampaignStatus, Channel, ContentStage, Severity } from '@/data/types';
import type { StockStatus } from './metrics';

export const channelLabel: Record<string, string> = {
  instagram: 'إنستغرام', snapchat: 'سناب شات', tiktok: 'تيك توك', google: 'جوجل', x: 'إكس', email: 'البريد', youtube: 'يوتيوب', website: 'الموقع',
} satisfies Record<Channel | 'youtube' | 'website', string>;

export const campaignStatusLabel: Record<CampaignStatus, string> = {
  active: 'نشطة', paused: 'متوقفة', scheduled: 'مجدولة', completed: 'منتهية',
};

export const severityLabel: Record<Severity, string> = {
  critical: 'حرج', serious: 'مرتفع', warning: 'تحذير', info: 'معلومة',
};

export const stockLabel: Record<StockStatus, string> = {
  out: 'نافد', low: 'منخفض', ok: 'متوفر', overstock: 'فائض',
};

export const agentStatusLabel: Record<AgentStatus, string> = {
  running: 'يعمل', idle: 'خامل', paused: 'متوقف', error: 'خطأ',
};

export const autonomyLabel = { suggest: 'يقترح فقط', approve: 'ينفذ بعد الاعتماد', auto: 'تلقائي' } as const;

export const stageLabel: Record<ContentStage, string> = {
  idea: 'فكرة', script: 'كتابة النص', production: 'إنتاج', review: 'مراجعة', published: 'منشور',
};

export const orderStatusLabel = {
  new: 'جديد', processing: 'قيد التجهيز', shipped: 'تم الشحن', delivered: 'تم التسليم', returned: 'مرتجع',
} as const;

export const salesChannelLabel = {
  store: 'الفروع', online: 'المتجر الإلكتروني', wholesale: 'الجملة', marketplace: 'المنصات',
} as const;

export const moduleLabel = {
  marketing: 'التسويق', sales: 'المبيعات', inventory: 'المخزون', market: 'السوق', content: 'المحتوى', agents: 'الوكلاء',
} as const;

export const contentTypeLabel = {
  video: 'فيديو', reel: 'ريلز', photo: 'تصوير', podcast: 'بودكاست', article: 'مقال', voiceover: 'تعليق صوتي',
} as const;

export const categoryLabel = {
  sidr: 'سدر', talh: 'طلح', sumra: 'سمرة', mountain: 'جبلي', comb: 'شمع', gift: 'هدايا', byproduct: 'منتجات النحل',
} as const;
