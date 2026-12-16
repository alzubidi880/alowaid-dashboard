/**
 * اختبار تشغيل شامل في متصفح حقيقي (Chromium) — يضغط كل زر في كل صفحة
 * على مقاس الكمبيوتر ومقاس الآيفون، ويتحقق من عدم وجود أخطاء أو تمدد أفقي.
 *
 * الاستخدام:
 *   npm run build && npx vite preview --port 4173 &
 *   node e2e/smoke.cjs http://localhost:4173 browser
 *   npm run build:preview && npx vite preview --outDir dist-preview --port 4174 &
 *   node e2e/smoke.cjs http://localhost:4174 hash
 * يتطلب حزمة playwright مثبتة في البيئة (غير مضافة لاعتماديات المشروع).
 */
const { chromium, devices } = require('playwright');

const BASE = process.argv[2] || 'http://localhost:4173';
const MODE = process.argv[3] || 'browser'; // browser | hash
const PAGES = [
  ['', 'مرحبًا بك في منظومة العويد الذكية'],
  ['marketing', 'إدارة التسويق والحملات الإعلانية'],
  ['sales', 'إدارة المبيعات وتحليل الأداء'],
  ['products', 'إدارة المنتجات والمخزون'],
  ['market', 'مراقبة السوق والمنافسين'],
  ['content', 'إدارة المحتوى والإنتاج الإعلامي'],
  ['agents', 'إدارة فريق وكلاء الذكاء الاصطناعي'],
  ['reports', 'التقارير والتنبيهات الإدارية'],
];
const url = (r) => (MODE === 'hash' ? `${BASE}/${r ? '#' + r : ''}` : `${BASE}/${r}`);

const results = [];
const fail = (m) => results.push(['FAIL', m]);
const ok = (m) => results.push(['ok', m]);

/** ينتظر ظهور العنوان المتوقع (الصفحات تُحمّل عند الطلب) ثم يعيد العنوان الفعلي */
async function h1(p, expected) {
  if (expected) await p.locator('h1', { hasText: expected }).first().waitFor({ timeout: 5000 }).catch(() => {});
  return (await p.locator('h1').first().textContent({ timeout: 5000 }))?.trim();
}

async function closeDialogs(p) {
  for (const name of ['إلغاء', 'إغلاق']) {
    const b = p.locator('[role=dialog] button, [role=alertdialog] button').filter({ hasText: name });
    if (await b.count()) await b.first().click();
    const x = p.locator(`[role=dialog] button[aria-label="${name}"]`);
    if (await x.count()) await x.first().click();
  }
}

async function run(label, ctxOpts) {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...ctxOpts, permissions: ['clipboard-read', 'clipboard-write'] });
  const p = await ctx.newPage();
  const errors = [];
  p.on('pageerror', (e) => errors.push(e.message));
  p.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  const mobile = (ctxOpts.viewport?.width ?? 1440) < 900;

  // 1) كل صفحة تفتح مباشرة من رابطها
  for (const [r, title] of PAGES) {
    await p.goto(url(r), { waitUntil: 'networkidle' });
    const t = await h1(p, title);
    t === title ? ok(`${label}: يفتح /${r || 'home'}`) : fail(`${label}: /${r} عنوان غير متوقع: ${t}`);
    const over = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    over > 0 ? fail(`${label}: تمدد أفقي ${over}px في /${r}`) : null;
    const unnamed = await p.evaluate(() => [...document.querySelectorAll('button, a')].filter((e) => !(e.getAttribute('aria-label') || e.textContent.trim() || e.title)).length);
    unnamed ? fail(`${label}: ${unnamed} زر بلا اسم في /${r}`) : null;
  }

  // 2) التنقل عبر القائمة الجانبية (مع فتح القائمة على الجوال)
  await p.goto(url(''), { waitUntil: 'networkidle' });
  for (const [r, title] of PAGES) {
    if (mobile) await p.getByRole('button', { name: 'فتح القائمة' }).click();
    await p.locator('aside nav a').nth(PAGES.findIndex((x) => x[0] === r)).click();
    const t = await h1(p, title);
    t === title ? ok(`${label}: القائمة ← ${r || 'home'}`) : fail(`${label}: القائمة ← ${r} أعطت ${t}`);
    if (MODE === 'hash') {
      const hash = await p.evaluate(() => location.hash);
      hash === (r ? '#' + r : '') ? null : fail(`${label}: الرابط لم يتحدث (${hash}) لـ ${r}`);
    }
  }

  // 3) ضغط كل زر في كل صفحة — تُعاد الصفحة لحالتها الأصلية قبل كل زر
  const fresh = async (r) => {
    await p.goto(url(r), { waitUntil: 'networkidle' });
    await p.evaluate(() => localStorage.clear());
    await p.reload({ waitUntil: 'networkidle' });
    await h1(p, PAGES.find((x) => x[0] === r)[1]);
  };
  for (const [r] of PAGES) {
    await fresh(r);
    const n = await p.locator('main button').count();
    let clicked = 0;
    for (let i = 0; i < n; i++) {
      if (i > 0) await fresh(r);
      const b = p.locator('main button').nth(i);
      if (!(await b.isVisible()) || !(await b.isEnabled())) continue;
      const name = ((await b.getAttribute('aria-label')) || (await b.textContent()) || '').trim();
      try {
        await b.click({ timeout: 2000 });
        clicked++;
      } catch (e) {
        fail(`${label}: تعذر ضغط «${name}» في /${r}: ${e.message.split('\n')[0]}`);
      }
      await closeDialogs(p);
      if (!(await p.locator('h1').count())) fail(`${label}: الصفحة تعطلت بعد «${name}» في /${r}`);
    }
    ok(`${label}: ضُغط ${clicked} من ${n} زرًا في /${r || 'home'}`);
  }

  // 4) سيناريوهات وظيفية
  await p.goto(url('marketing'), { waitUntil: 'networkidle' });
  await p.getByRole('button', { name: /حملة جديدة/ }).click();
  await p.getByRole('button', { name: 'حفظ الحملة' }).click();
  (await p.getByRole('alert').count()) ? ok(`${label}: تحقق نموذج الحملة`) : fail(`${label}: لا رسالة خطأ للنموذج`);
  await p.getByLabel('اسم الحملة').fill('حملة اختبار');
  await p.getByRole('button', { name: 'حفظ الحملة' }).click();
  (await p.getByText('[تجريبي] حملة اختبار').count()) ? ok(`${label}: إضافة حملة`) : fail(`${label}: الحملة لم تُضف`);

  await p.goto(url('content'), { waitUntil: 'networkidle' });
  await p.getByLabel('عنوان فكرة محتوى جديدة').fill('فكرة اختبار');
  await p.getByRole('button', { name: /إضافة/ }).click();
  (await p.getByText('فكرة اختبار').count()) ? ok(`${label}: إضافة فكرة محتوى`) : fail(`${label}: الفكرة لم تُضف`);

  await p.goto(url('agents'), { waitUntil: 'networkidle' });
  await p.getByLabel('تصفية السجل حسب الوكيل').selectOption({ label: 'وكيل المخزون' });
  ok(`${label}: تصفية سجل الوكلاء`);

  await p.goto(url('reports'), { waitUntil: 'networkidle' });
  await p.getByRole('button', { name: /نسخ البيانات/ }).first().click();
  (await p.getByText('تم النسخ ✓').waitFor({ timeout: 3000 }).then(() => 1, () => 0)) ? ok(`${label}: نسخ بيانات التقرير`) : fail(`${label}: النسخ لم يعمل`);

  // إعادة الضبط عبر نافذة التأكيد
  if (mobile) await p.getByRole('button', { name: 'فتح القائمة' }).click();
  await p.getByRole('button', { name: /إعادة ضبط البيانات/ }).click();
  await p.getByRole('alertdialog').getByRole('button', { name: 'إعادة الضبط' }).click();
  await p.goto(url('marketing'), { waitUntil: 'networkidle' });
  (await p.getByText('[تجريبي] حملة اختبار').count()) === 0 ? ok(`${label}: إعادة ضبط البيانات`) : fail(`${label}: إعادة الضبط لم تعمل`);

  // الحفظ المحلي بعد إعادة التحميل
  await p.getByRole('button', { name: /^إيقاف \[تجريبي\] حملة رمضان/ }).click();
  await p.reload({ waitUntil: 'networkidle' });
  (await p.getByRole('button', { name: /^تشغيل \[تجريبي\] حملة رمضان/ }).count()) ? ok(`${label}: الحفظ المحلي بعد التحديث`) : fail(`${label}: لم يُحفظ التعديل`);

  if (errors.length) fail(`${label}: أخطاء في المتصفح: ${[...new Set(errors)].join(' | ')}`);
  await browser.close();
}

(async () => {
  await run(`كمبيوتر/${MODE}`, { viewport: { width: 1440, height: 900 } });
  const { defaultBrowserType, ...iphone } = devices['iPhone 14'];
  await run(`آيفون/${MODE}`, iphone);
  const fails = results.filter((r) => r[0] === 'FAIL');
  console.log(results.map((r) => `${r[0] === 'ok' ? '✓' : '✗'} ${r[1]}`).join('\n'));
  console.log(`\n${results.length - fails.length} ناجح، ${fails.length} فاشل`);
  process.exit(fails.length ? 1 : 0);
})();
