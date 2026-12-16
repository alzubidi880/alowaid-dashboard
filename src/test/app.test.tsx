import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from '@/App';
import { StoreProvider } from '@/context/store';

const renderAt = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <StoreProvider persist={false}>
        <App />
      </StoreProvider>
    </MemoryRouter>,
  );

const PAGES: [string, string][] = [
  ['/', 'مرحبًا بك في منظومة العويد الذكية'],
  ['/marketing', 'إدارة التسويق والحملات الإعلانية'],
  ['/sales', 'إدارة المبيعات وتحليل الأداء'],
  ['/products', 'إدارة المنتجات والمخزون'],
  ['/market', 'مراقبة السوق والمنافسين'],
  ['/content', 'إدارة المحتوى والإنتاج الإعلامي'],
  ['/agents', 'إدارة فريق وكلاء الذكاء الاصطناعي'],
  ['/reports', 'التقارير والتنبيهات الإدارية'],
];

describe('صفحات لوحة التحكم', () => {
  it.each(PAGES)('تعرض الصفحة %s', async (path, heading) => {
    renderAt(path);
    expect(await screen.findByRole('heading', { level: 1, name: heading })).toBeInTheDocument();
    expect(screen.getAllByText('بيانات تجريبية').length).toBeGreaterThan(0);
  });

  it('تعرض صفحة 404 لمسار غير معروف', async () => {
    renderAt('/unknown');
    expect(await screen.findByText('الصفحة غير موجودة')).toBeInTheDocument();
  });

  it('القائمة الجانبية تحتوي الأقسام الثمانية', () => {
    renderAt('/');
    const nav = screen.getByRole('complementary', { name: 'القائمة الرئيسية' });
    expect(within(nav).getAllByRole('link').filter((a) => a.classList.contains('nav-link'))).toHaveLength(8);
  });
});

describe('التفاعلات', () => {
  it('تعليم تنبيه كمقروء يحدّث العداد', async () => {
    const user = userEvent.setup();
    renderAt('/reports');
    await screen.findByRole('heading', { level: 1, name: 'التقارير والتنبيهات الإدارية' });
    expect(screen.getByLabelText('5 تنبيهات غير مقروءة')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'تعليم "نفاد مخزون عسل السمرة" كمقروء' }));
    expect(screen.getByLabelText('4 تنبيهات غير مقروءة')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /تعليم الكل كمقروء/ }));
    expect(screen.queryByLabelText(/^\d+ تنبيهات غير مقروءة$/)).not.toBeInTheDocument();
  });

  it('إيقاف حملة وإضافة حملة جديدة مع التحقق من المدخلات', async () => {
    const user = userEvent.setup();
    renderAt('/marketing');
    await screen.findByRole('heading', { level: 1, name: 'إدارة التسويق والحملات الإعلانية' });
    await user.click(screen.getByRole('button', { name: 'إيقاف [تجريبي] حملة رمضان — عسل السدر' }));
    expect(screen.getByRole('button', { name: 'تشغيل [تجريبي] حملة رمضان — عسل السدر' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /حملة جديدة/ }));
    const dialog = screen.getByRole('dialog');
    await user.click(within(dialog).getByRole('button', { name: 'حفظ الحملة' }));
    expect(within(dialog).getByRole('alert')).toHaveTextContent('٣ أحرف');
    await user.type(within(dialog).getByLabelText('اسم الحملة'), 'عروض العيد');
    await user.click(within(dialog).getByRole('button', { name: 'حفظ الحملة' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByText('[تجريبي] عروض العيد')).toBeInTheDocument();
  });

  it('تصفية الحملات والبحث', async () => {
    const user = userEvent.setup();
    renderAt('/marketing');
    await screen.findByRole('heading', { level: 1, name: 'إدارة التسويق والحملات الإعلانية' });
    await user.click(screen.getByRole('radio', { name: 'مجدولة' }));
    expect(screen.getAllByText(/^\[تجريبي\]/)).toHaveLength(1);
    await user.click(screen.getByRole('radio', { name: 'الكل' }));
    await user.type(screen.getByLabelText('بحث عن حملة'), 'غير موجود');
    expect(screen.getByText('لا توجد حملات مطابقة.')).toBeInTheDocument();
  });

  it('استلام مخزون لمنتج نافد', async () => {
    const user = userEvent.setup();
    renderAt('/products');
    await screen.findByRole('heading', { level: 1, name: 'إدارة المنتجات والمخزون' });
    await user.click(screen.getByRole('radio', { name: /نافد/ }));
    await user.click(screen.getByRole('button', { name: /استلام ٣٠٠/ }));
    expect(screen.getByText('لا توجد منتجات مطابقة.')).toBeInTheDocument();
  });

  it('إيقاف وكيل وتعطيل زر التشغيل', async () => {
    const user = userEvent.setup();
    renderAt('/agents');
    await screen.findByRole('heading', { level: 1, name: 'إدارة فريق وكلاء الذكاء الاصطناعي' });
    const card = screen.getByRole('heading', { name: 'وكيل التسويق' }).closest('article')!;
    await user.click(within(card).getByRole('button', { name: /إيقاف/ }));
    expect(within(card).getByRole('button', { name: /تشغيل الآن/ })).toBeDisabled();
    expect(within(card).getByRole('button', { name: /استئناف/ })).toBeInTheDocument();
  });

  it('نقل محتوى للمرحلة التالية وإضافة فكرة', async () => {
    const user = userEvent.setup();
    renderAt('/content');
    await screen.findByRole('heading', { level: 1, name: 'إدارة المحتوى والإنتاج الإعلامي' });
    await user.click(screen.getByRole('button', { name: 'نقل "جلسة تصوير صندوق الهدايا الفاخر" للمرحلة التالية' }));
    const scriptCol = screen.getByRole('region', { name: 'مرحلة كتابة النص' });
    expect(within(scriptCol).getByText('جلسة تصوير صندوق الهدايا الفاخر')).toBeInTheDocument();
    await user.type(screen.getByLabelText('عنوان فكرة محتوى جديدة'), 'وصفة كيكة العسل');
    await user.click(screen.getByRole('button', { name: /إضافة/ }));
    expect(within(screen.getByRole('region', { name: 'مرحلة فكرة' })).getByText('وصفة كيكة العسل')).toBeInTheDocument();
  });

  it('تبديل الرسم إلى عرض جدولي', async () => {
    const user = userEvent.setup();
    renderAt('/');
    await user.click(screen.getAllByRole('button', { name: 'عرض كجدول' })[0]);
    expect(screen.getByRole('columnheader', { name: 'المستهدف' })).toBeInTheDocument();
  });

  it('إعادة ضبط البيانات عبر نافذة تأكيد داخلية', async () => {
    const user = userEvent.setup();
    renderAt('/reports');
    await screen.findByRole('heading', { level: 1, name: 'التقارير والتنبيهات الإدارية' });
    await user.click(screen.getByRole('button', { name: /تعليم الكل كمقروء/ }));
    expect(screen.queryByLabelText(/^\d+ تنبيهات غير مقروءة$/)).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /إعادة ضبط البيانات/ }));
    const dlg = screen.getByRole('alertdialog');
    await user.click(within(dlg).getByRole('button', { name: 'إلغاء' }));
    expect(screen.queryByRole('alertdialog')).not.toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /إعادة ضبط البيانات/ }));
    await user.click(within(screen.getByRole('alertdialog')).getByRole('button', { name: 'إعادة الضبط' }));
    expect(screen.getByLabelText('5 تنبيهات غير مقروءة')).toBeInTheDocument();
  });

  it('نسخ بيانات تقرير', async () => {
    const user = userEvent.setup();
    renderAt('/reports');
    await screen.findByRole('heading', { level: 1, name: 'التقارير والتنبيهات الإدارية' });
    await user.click(screen.getAllByRole('button', { name: /نسخ البيانات/ })[0]);
    expect(await screen.findByText('تم النسخ ✓')).toBeInTheDocument();
    expect(await navigator.clipboard.readText()).toContain('الشهر,الإيرادات');
  });
});
