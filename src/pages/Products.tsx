import { useMemo, useState } from 'react';
import { PackagePlus, Search } from 'lucide-react';
import { useStore } from '@/context/store';
import { Badge, Card, Kpi, PageHeader, Segmented, EmptyState } from '@/components/ui';
import { daysOfCover, grossMargin, inventoryValue, stockStatus, suggestedReorder, type StockStatus } from '@/lib/metrics';
import { formatCurrency, formatNumber, formatPercent } from '@/lib/format';
import { categoryLabel, stockLabel } from '@/lib/labels';

const stockTone = { out: 'critical', low: 'warning', ok: 'good', overstock: 'neutral' } as const;
type Filter = 'all' | StockStatus;

export default function Products() {
  const { state, dispatch } = useStore();
  const [filter, setFilter] = useState<Filter>('all');
  const [q, setQ] = useState('');

  const rows = useMemo(
    () =>
      state.products
        .map((p) => ({ ...p, status: stockStatus(p) }))
        .filter((p) => (filter === 'all' || p.status === filter) && (p.name.includes(q.trim()) || p.sku.toLowerCase().includes(q.trim().toLowerCase()))),
    [state.products, filter, q],
  );

  const counts = state.products.reduce<Record<StockStatus, number>>(
    (acc, p) => ({ ...acc, [stockStatus(p)]: acc[stockStatus(p)] + 1 }),
    { out: 0, low: 0, ok: 0, overstock: 0 },
  );
  const avgMargin = state.products.reduce((s, p) => s + grossMargin(p), 0) / state.products.length;

  return (
    <>
      <PageHeader title="إدارة المنتجات والمخزون" subtitle="مستويات المخزون والهوامش واقتراحات إعادة الطلب." />

      <div className="kpi-grid">
        <Kpi label="قيمة المخزون (بالتكلفة)" value={formatCurrency(inventoryValue(state.products), true)} />
        <Kpi label="عدد المنتجات" value={formatNumber(state.products.length)} hint={`${formatNumber(state.products.reduce((s, p) => s + p.stock, 0))} وحدة`} />
        <Kpi label="تحتاج إعادة طلب" value={formatNumber(counts.out + counts.low)} hint={`${formatNumber(counts.out)} نافد · ${formatNumber(counts.low)} منخفض`} />
        <Kpi label="متوسط هامش الربح" value={formatPercent(avgMargin)} />
      </div>

      <Card
        title="قائمة المنتجات"
        actions={
          <label className="search">
            <Search size={15} aria-hidden />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="بحث بالاسم أو الرمز" aria-label="بحث في المنتجات" />
          </label>
        }
      >
        <Segmented<Filter>
          label="تصفية حسب حالة المخزون"
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: `الكل (${formatNumber(state.products.length)})` },
            { value: 'out', label: `${stockLabel.out} (${formatNumber(counts.out)})` },
            { value: 'low', label: `${stockLabel.low} (${formatNumber(counts.low)})` },
            { value: 'ok', label: `${stockLabel.ok} (${formatNumber(counts.ok)})` },
            { value: 'overstock', label: `${stockLabel.overstock} (${formatNumber(counts.overstock)})` },
          ]}
        />
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>المنتج</th><th>الفئة</th><th>السعر</th><th>الهامش</th><th>المخزون</th><th>أيام التغطية</th><th>الحالة</th><th>المستودع</th><th>إعادة الطلب المقترحة</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((p) => {
                const cover = daysOfCover(p);
                const reorder = suggestedReorder(p);
                return (
                  <tr key={p.id} className={p.status === 'out' ? 'row-critical' : ''}>
                    <td>
                      <div className="cell-main">{p.name}</div>
                      <div className="muted small mono">{p.sku}</div>
                    </td>
                    <td>{categoryLabel[p.category]}</td>
                    <td className="num">{formatCurrency(p.price)}</td>
                    <td className="num">{formatPercent(grossMargin(p), 0)}</td>
                    <td className="num">
                      {formatNumber(p.stock)}
                      <div className="stock-meter" aria-hidden>
                        <span style={{ width: `${Math.min(100, (p.stock / (p.reorderPoint * 3)) * 100)}%` }} data-status={p.status} />
                        <i style={{ insetInlineStart: `${100 / 3}%` }} />
                      </div>
                    </td>
                    <td className="num">{Number.isFinite(cover) ? `${formatNumber(cover)} يوم` : '—'}</td>
                    <td><Badge tone={stockTone[p.status]}>{stockLabel[p.status]}</Badge></td>
                    <td>{p.warehouse}</td>
                    <td>
                      {reorder > 0 && (p.status === 'out' || p.status === 'low') ? (
                        <button
                          className="btn small outline"
                          onClick={() => dispatch({ type: 'product/restock', id: p.id, qty: reorder })}
                          title="محاكاة استلام الكمية في المخزون"
                        >
                          <PackagePlus size={14} aria-hidden /> استلام {formatNumber(reorder)}
                        </button>
                      ) : (
                        <span className="muted small">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          {rows.length === 0 && <EmptyState>لا توجد منتجات مطابقة.</EmptyState>}
        </div>
        <p className="muted small">الخط العمودي في مؤشر المخزون يمثّل حد إعادة الطلب. الكمية المقترحة = تغطية شهرين من المبيعات ناقص المخزون الحالي. زر «استلام» محاكاة محلية فقط.</p>
      </Card>
    </>
  );
}
