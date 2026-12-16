/**
 * ⚠️ بيانات تجريبية بالكامل (DEMO DATA)
 * جميع الأسماء والأرقام والعملاء والمنافسين هنا وهمية لأغراض العرض والاختبار فقط،
 * ولا تمثل أي بيانات حقيقية لشركة العويد أو لأي جهة أخرى.
 * عند الربط بالأنظمة الحقيقية تُستبدل هذه الوحدة بطبقة API داخل src/lib/api.ts.
 */
import type {
  Agent,
  AgentLog,
  AlertItem,
  Campaign,
  Competitor,
  ContentItem,
  MarketSignal,
  MonthlySales,
  Order,
  PricePoint,
  Product,
  Report,
} from './types';

export const DEMO_LABEL = 'بيانات تجريبية';

export const campaigns: Campaign[] = [
  { id: 'CMP-001', name: '[تجريبي] حملة رمضان — عسل السدر', channel: 'instagram', status: 'active', budget: 4920, spent: 3380, impressions: 1840000, clicks: 38600, conversions: 1240, revenue: 15250, startDate: '2026-11-20', endDate: '2027-01-15', owner: 'وكيل التسويق' },
  { id: 'CMP-002', name: '[تجريبي] عروض الشتاء — سناب', channel: 'snapchat', status: 'active', budget: 2870, spent: 1870, impressions: 2210000, clicks: 29400, conversions: 690, revenue: 6790, startDate: '2026-12-01', endDate: '2027-01-31', owner: 'فريق التسويق' },
  { id: 'CMP-003', name: '[تجريبي] فيديوهات المنحل — تيك توك', channel: 'tiktok', status: 'active', budget: 2300, spent: 1600, impressions: 3150000, clicks: 41200, conversions: 520, revenue: 4690, startDate: '2026-11-10', endDate: '2026-12-31', owner: 'وكيل المحتوى' },
  { id: 'CMP-004', name: '[تجريبي] بحث جوجل — عسل طبيعي', channel: 'google', status: 'active', budget: 1800, spent: 1440, impressions: 412000, clicks: 18900, conversions: 860, revenue: 8110, startDate: '2026-10-01', endDate: '2027-03-31', owner: 'فريق التسويق' },
  { id: 'CMP-005', name: '[تجريبي] هدايا الشركات — بريد', channel: 'email', status: 'scheduled', budget: 490, spent: 0, impressions: 0, clicks: 0, conversions: 0, revenue: 0, startDate: '2026-12-22', endDate: '2027-01-10', owner: 'وكيل المبيعات' },
  { id: 'CMP-006', name: '[تجريبي] العودة للمدارس — X', channel: 'x', status: 'completed', budget: 1480, spent: 1470, impressions: 980000, clicks: 12100, conversions: 310, revenue: 2800, startDate: '2026-09-15', endDate: '2026-09-30', owner: 'فريق التسويق' },
  { id: 'CMP-007', name: '[تجريبي] إطلاق عسل الطلح', channel: 'instagram', status: 'paused', budget: 2050, spent: 690, impressions: 520000, clicks: 6100, conversions: 95, revenue: 810, startDate: '2026-11-25', endDate: '2027-01-05', owner: 'وكيل التسويق' },
];

export const monthlySales: MonthlySales[] = [
  { month: '2026-01', revenue: 33780, orders: 2310, target: 32800 },
  { month: '2026-02', revenue: 32640, orders: 2205, target: 32800 },
  { month: '2026-03', revenue: 52890, orders: 3480, target: 49200 },
  { month: '2026-04', revenue: 42640, orders: 2890, target: 42640 },
  { month: '2026-05', revenue: 36570, orders: 2480, target: 36900 },
  { month: '2026-06', revenue: 32880, orders: 2240, target: 35260 },
  { month: '2026-07', revenue: 31820, orders: 2150, target: 34440 },
  { month: '2026-08', revenue: 34850, orders: 2370, target: 35260 },
  { month: '2026-09', revenue: 40840, orders: 2760, target: 38540 },
  { month: '2026-10', revenue: 43540, orders: 2940, target: 41000 },
  { month: '2026-11', revenue: 48130, orders: 3210, target: 45920 },
  { month: '2026-12', revenue: 29680, orders: 1980, target: 53300 },
];

export const salesByChannel: { channel: string; key: string; value: number }[] = [
  { channel: 'المتجر الإلكتروني', key: 'online', value: 197620 },
  { channel: 'الفروع', key: 'store', value: 162360 },
  { channel: 'الجملة والشركات', key: 'wholesale', value: 83640 },
  { channel: 'المنصات الإلكترونية', key: 'marketplace', value: 16650 },
];

export const salesByRegion: { region: string; value: number }[] = [
  { region: 'العاصمة', value: 150880 },
  { region: 'حولي', value: 99220 },
  { region: 'الفروانية', value: 70520 },
  { region: 'الأحمدي', value: 52480 },
  { region: 'الجهراء', value: 42640 },
  { region: 'مبارك الكبير', value: 44530 },
];

export const orders: Order[] = [
  { id: 'ORD-10421', customer: 'عميل تجريبي 1', city: 'مدينة الكويت', channel: 'online', total: 69, items: 3, status: 'new', date: '2026-12-16' },
  { id: 'ORD-10420', customer: 'شركة تجريبية للهدايا', city: 'حولي', channel: 'wholesale', total: 1508.75, items: 120, status: 'processing', date: '2026-12-16' },
  { id: 'ORD-10419', customer: 'عميل تجريبي 2', city: 'الفروانية', channel: 'store', total: 30, items: 1, status: 'delivered', date: '2026-12-15' },
  { id: 'ORD-10418', customer: 'عميل تجريبي 3', city: 'الأحمدي', channel: 'online', total: 102.5, items: 4, status: 'shipped', date: '2026-12-15' },
  { id: 'ORD-10417', customer: 'عميل تجريبي 4', city: 'الجهراء', channel: 'marketplace', total: 23.75, items: 1, status: 'returned', date: '2026-12-14' },
  { id: 'ORD-10416', customer: 'عميل تجريبي 5', city: 'مدينة الكويت', channel: 'online', total: 172.25, items: 6, status: 'delivered', date: '2026-12-14' },
  { id: 'ORD-10415', customer: 'مؤسسة تجريبية', city: 'مدينة الكويت', channel: 'wholesale', total: 787.25, items: 60, status: 'shipped', date: '2026-12-13' },
  { id: 'ORD-10414', customer: 'عميل تجريبي 6', city: 'حولي', channel: 'store', total: 59.75, items: 2, status: 'delivered', date: '2026-12-13' },
];

export const products: Product[] = [
  { id: 'P-01', sku: 'ALW-SDR-1K', name: 'عسل سدر جبلي ممتاز (تجريبي)', category: 'sidr', weightGrams: 1000, price: 37, cost: 17.25, stock: 320, reorderPoint: 150, monthlySales: 410, warehouse: 'الشويخ', rating: 4.9 },
  { id: 'P-02', sku: 'ALW-SDR-500', name: 'عسل سدر ملكي ٥٠٠ جم (تجريبي)', category: 'sidr', weightGrams: 500, price: 19.75, cost: 9.25, stock: 48, reorderPoint: 120, monthlySales: 380, warehouse: 'الشويخ', rating: 4.8 },
  { id: 'P-03', sku: 'ALW-TLH-1K', name: 'عسل طلح بري (تجريبي)', category: 'talh', weightGrams: 1000, price: 26.25, cost: 11.5, stock: 210, reorderPoint: 100, monthlySales: 190, warehouse: 'الري', rating: 4.7 },
  { id: 'P-04', sku: 'ALW-SMR-1K', name: 'عسل سمرة (تجريبي)', category: 'sumra', weightGrams: 1000, price: 23.75, cost: 10.25, stock: 0, reorderPoint: 80, monthlySales: 150, warehouse: 'الري', rating: 4.6 },
  { id: 'P-05', sku: 'ALW-MNT-750', name: 'عسل جبلي ٧٥٠ جم (تجريبي)', category: 'mountain', weightGrams: 750, price: 31.25, cost: 14.75, stock: 95, reorderPoint: 90, monthlySales: 120, warehouse: 'صبحان', rating: 4.8 },
  { id: 'P-06', sku: 'ALW-CMB-01', name: 'شمع عسل طبيعي (تجريبي)', category: 'comb', weightGrams: 400, price: 17.25, cost: 7.75, stock: 140, reorderPoint: 60, monthlySales: 85, warehouse: 'الشويخ', rating: 4.7 },
  { id: 'P-07', sku: 'ALW-GFT-LUX', name: 'صندوق هدايا فاخر (تجريبي)', category: 'gift', weightGrams: 1500, price: 56.5, cost: 27, stock: 62, reorderPoint: 70, monthlySales: 140, warehouse: 'الشويخ', rating: 4.9 },
  { id: 'P-08', sku: 'ALW-RJL-50', name: 'غذاء ملكات ٥٠ جم (تجريبي)', category: 'byproduct', weightGrams: 50, price: 14.75, cost: 5.75, stock: 260, reorderPoint: 50, monthlySales: 60, warehouse: 'الأحمدي', rating: 4.5 },
  { id: 'P-09', sku: 'ALW-PLN-250', name: 'حبوب لقاح ٢٥٠ جم (تجريبي)', category: 'byproduct', weightGrams: 250, price: 7.75, cost: 3, stock: 410, reorderPoint: 80, monthlySales: 70, warehouse: 'الأحمدي', rating: 4.4 },
];

export const competitors: Competitor[] = [
  { id: 'C-A', name: 'منافس تجريبي (أ)', segment: 'عسل فاخر — متاجر إلكترونية', priceIndex: 92, rating: 4.6, socialFollowers: 410000, followersGrowth: 4.2, lastMove: 'خصم ١٥٪ على السدر لمدة أسبوع', threat: 'high' },
  { id: 'C-B', name: 'منافس تجريبي (ب)', segment: 'عسل مستورد — الجمعيات التعاونية', priceIndex: 61, rating: 4.1, socialFollowers: 180000, followersGrowth: 1.1, lastMove: 'دخول سلسلة متاجر جديدة', threat: 'medium' },
  { id: 'C-C', name: 'منافس تجريبي (ج)', segment: 'مناحل محلية — هدايا', priceIndex: 108, rating: 4.7, socialFollowers: 95000, followersGrowth: 6.8, lastMove: 'إطلاق صناديق هدايا للشركات', threat: 'high' },
  { id: 'C-D', name: 'منافس تجريبي (د)', segment: 'منصات بيع إلكترونية', priceIndex: 78, rating: 3.9, socialFollowers: 52000, followersGrowth: 0.4, lastMove: 'لا تغييرات ملحوظة', threat: 'low' },
];

export const pricePoints: PricePoint[] = [
  { product: 'سدر ١ كجم', alowaid: 37, competitorA: 34, competitorB: 23, competitorC: 40.25 },
  { product: 'طلح ١ كجم', alowaid: 26.25, competitorA: 24.5, competitorB: 15.5, competitorC: 28 },
  { product: 'سمرة ١ كجم', alowaid: 23.75, competitorA: 22.5, competitorB: 14, competitorC: 25.5 },
  { product: 'شمع ٤٠٠ جم', alowaid: 17.25, competitorA: 16.25, competitorB: 9.75, competitorC: 18.75 },
];

export const marketSignals: MarketSignal[] = [
  { id: 'S-1', title: 'ارتفاع البحث عن "عسل سدر أصلي" بنسبة ٣٤٪ مع اقتراب رمضان', source: 'مؤشر بحث (محاكاة)', impact: 'positive', date: '2026-12-15' },
  { id: 'S-2', title: 'منافس تجريبي (أ) يطلق خصمًا على منتجات السدر', source: 'رصد المتاجر (محاكاة)', impact: 'negative', date: '2026-12-14' },
  { id: 'S-3', title: 'زيادة الطلب على هدايا الشركات في نهاية العام', source: 'تحليل المبيعات (محاكاة)', impact: 'positive', date: '2026-12-12' },
  { id: 'S-4', title: 'تذبذب أسعار الشحن الدولي للعبوات الزجاجية', source: 'مورّدون (محاكاة)', impact: 'negative', date: '2026-12-10' },
  { id: 'S-5', title: 'نمو محتوى "المناحل" على تيك توك بشكل لافت', source: 'رصد اجتماعي (محاكاة)', impact: 'neutral', date: '2026-12-09' },
];

export const contentItems: ContentItem[] = [
  { id: 'CT-01', title: 'رحلة النحل إلى جبال السدر', type: 'video', channel: 'youtube', stage: 'production', assignee: 'فريق الإنتاج', dueDate: '2026-12-22', aiAssisted: true },
  { id: 'CT-02', title: 'ريلز: كيف تميّز العسل الأصلي؟', type: 'reel', channel: 'instagram', stage: 'review', assignee: 'وكيل المحتوى', dueDate: '2026-12-18', aiAssisted: true },
  { id: 'CT-03', title: 'تعليق صوتي لإعلان رمضان', type: 'voiceover', channel: 'snapchat', stage: 'script', assignee: 'استوديو الصوت', dueDate: '2026-12-20', aiAssisted: true },
  { id: 'CT-04', title: 'جلسة تصوير صندوق الهدايا الفاخر', type: 'photo', channel: 'website', stage: 'idea', assignee: 'فريق الإنتاج', dueDate: '2026-12-28', aiAssisted: false },
  { id: 'CT-05', title: 'بودكاست: قصة النحّال السعودي', type: 'podcast', channel: 'youtube', stage: 'idea', assignee: 'استوديو الصوت', dueDate: '2027-01-05', aiAssisted: false },
  { id: 'CT-06', title: 'مقال: فوائد عسل الطلح', type: 'article', channel: 'website', stage: 'published', assignee: 'وكيل المحتوى', dueDate: '2026-12-10', aiAssisted: true },
  { id: 'CT-07', title: 'تيك توك: يوم في المنحل', type: 'reel', channel: 'tiktok', stage: 'published', assignee: 'فريق الإنتاج', dueDate: '2026-12-08', aiAssisted: false },
  { id: 'CT-08', title: 'سلسلة قصص: وصفات بالعسل', type: 'reel', channel: 'snapchat', stage: 'script', assignee: 'وكيل المحتوى', dueDate: '2026-12-24', aiAssisted: true },
];

export const agents: Agent[] = [
  { id: 'AG-MKT', name: 'وكيل التسويق', role: 'تحسين الحملات وتوزيع الميزانيات واقتراح الجماهير', department: 'marketing', status: 'running', autonomy: 'approve', tasksToday: 34, successRate: 94, lastRun: '2026-12-16T19:20:00', currentTask: 'تحليل أداء حملة رمضان واقتراح إعادة توزيع الميزانية', model: 'نموذج لغوي (غير مربوط)' },
  { id: 'AG-SLS', name: 'وكيل المبيعات', role: 'تحليل الطلبات والتنبؤ بالمبيعات ومتابعة العملاء', department: 'sales', status: 'running', autonomy: 'suggest', tasksToday: 21, successRate: 91, lastRun: '2026-12-16T19:05:00', currentTask: 'توقع مبيعات الأسبوعين القادمين', model: 'نموذج لغوي (غير مربوط)' },
  { id: 'AG-INV', name: 'وكيل المخزون', role: 'مراقبة المخزون واقتراح أوامر الشراء', department: 'inventory', status: 'idle', autonomy: 'approve', tasksToday: 12, successRate: 98, lastRun: '2026-12-16T18:00:00', currentTask: 'بانتظار الدورة التالية', model: 'نموذج لغوي (غير مربوط)' },
  { id: 'AG-MRK', name: 'وكيل رصد السوق', role: 'رصد أسعار المنافسين والاتجاهات', department: 'market', status: 'running', autonomy: 'auto', tasksToday: 48, successRate: 89, lastRun: '2026-12-16T19:28:00', currentTask: 'مقارنة أسعار السدر لدى ٤ منافسين', model: 'نموذج لغوي (غير مربوط)' },
  { id: 'AG-CNT', name: 'وكيل المحتوى', role: 'كتابة النصوص والسكربتات والتعليقات الصوتية', department: 'content', status: 'paused', autonomy: 'suggest', tasksToday: 9, successRate: 87, lastRun: '2026-12-16T15:40:00', currentTask: 'متوقف يدويًا — بانتظار اعتماد الهوية الصوتية', model: 'نموذج لغوي (غير مربوط)' },
  { id: 'AG-RPT', name: 'وكيل التقارير', role: 'إعداد التقارير الدورية والتنبيهات الإدارية', department: 'reports', status: 'error', autonomy: 'auto', tasksToday: 3, successRate: 76, lastRun: '2026-12-16T08:00:00', currentTask: 'فشل في جلب بيانات المبيعات (محاكاة خطأ)', model: 'نموذج لغوي (غير مربوط)' },
];

export const agentLogs: AgentLog[] = [
  { id: 'L-1', agentId: 'AG-MRK', time: '19:28', message: 'رُصد تغيير سعر لدى منافس تجريبي (أ): سدر ١ كجم ← ٣٤ د.ك', level: 'warning' },
  { id: 'L-2', agentId: 'AG-MKT', time: '19:20', message: 'اقتراح: نقل ٤١٠ د.ك من حملة الطلح المتوقفة إلى حملة رمضان (بانتظار الاعتماد)', level: 'info' },
  { id: 'L-3', agentId: 'AG-SLS', time: '19:05', message: 'اكتمل توقع المبيعات: نمو متوقع ١٨٪ خلال أسبوعين', level: 'success' },
  { id: 'L-4', agentId: 'AG-INV', time: '18:00', message: 'تنبيه: مخزون "عسل سدر ملكي ٥٠٠ جم" أقل من حد إعادة الطلب', level: 'warning' },
  { id: 'L-5', agentId: 'AG-RPT', time: '08:00', message: 'فشل إنشاء التقرير اليومي: مصدر البيانات غير متاح (محاكاة)', level: 'error' },
  { id: 'L-6', agentId: 'AG-CNT', time: '15:40', message: 'أُوقف الوكيل يدويًا بواسطة المدير', level: 'info' },
];

export const alerts: AlertItem[] = [
  { id: 'A-1', title: 'نفاد مخزون عسل السمرة', description: 'المخزون صفر في مستودع الري، والمبيعات الشهرية ١٥٠ وحدة.', severity: 'critical', module: 'inventory', date: '2026-12-16T18:00:00', read: false },
  { id: 'A-2', title: 'مبيعات ديسمبر أقل من المستهدف', description: 'تحقق ٥٦٪ من المستهدف حتى منتصف الشهر.', severity: 'serious', module: 'sales', date: '2026-12-16T12:00:00', read: false },
  { id: 'A-3', title: 'منافس يخفّض أسعار السدر', description: 'منافس تجريبي (أ) خفّض السعر ٨٪ دون سعر العويد.', severity: 'warning', module: 'market', date: '2026-12-16T19:28:00', read: false },
  { id: 'A-4', title: 'وكيل التقارير متعطل', description: 'تعذر إنشاء التقرير اليومي — يتطلب مراجعة.', severity: 'serious', module: 'agents', date: '2026-12-16T08:00:00', read: false },
  { id: 'A-5', title: 'مخزون منخفض: سدر ملكي ٥٠٠ جم', description: 'المتبقي ٤٨ وحدة، يكفي نحو ٤ أيام.', severity: 'warning', module: 'inventory', date: '2026-12-16T18:00:00', read: false },
  { id: 'A-6', title: 'محتوى بانتظار المراجعة', description: 'ريلز "كيف تميّز العسل الأصلي؟" جاهز للاعتماد.', severity: 'info', module: 'content', date: '2026-12-16T10:30:00', read: true },
  { id: 'A-7', title: 'حملة الطلح متوقفة', description: 'العائد على الإنفاق أقل من ١٫٥ — أُوقفت مؤقتًا.', severity: 'info', module: 'marketing', date: '2026-12-15T16:00:00', read: true },
];

export const reports: Report[] = [
  { id: 'R-1', title: 'تقرير المبيعات الأسبوعي', period: '٨–١٤ ديسمبر ٢٠٢٦', type: 'weekly', generatedBy: 'وكيل التقارير', date: '2026-12-15', summary: 'نمو ٦٪ عن الأسبوع السابق، والمتجر الإلكتروني يتصدر القنوات.' },
  { id: 'R-2', title: 'أداء الحملات الإعلانية', period: 'نوفمبر ٢٠٢٦', type: 'monthly', generatedBy: 'وكيل التسويق', date: '2026-12-02', summary: 'متوسط العائد على الإنفاق ٤٫١ وأفضل قناة هي بحث جوجل.' },
  { id: 'R-3', title: 'حالة المخزون وإعادة الطلب', period: '١٦ ديسمبر ٢٠٢٦', type: 'daily', generatedBy: 'وكيل المخزون', date: '2026-12-16', summary: 'منتج واحد نافد و٣ منتجات تحت حد إعادة الطلب.' },
  { id: 'R-4', title: 'رصد المنافسين', period: 'الربع الرابع ٢٠٢٦', type: 'quarterly', generatedBy: 'وكيل رصد السوق', date: '2026-12-01', summary: 'ضغط سعري في فئة السدر وفرصة في هدايا الشركات.' },
];
