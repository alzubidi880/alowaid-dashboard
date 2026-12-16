import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout';
import Overview from '@/pages/Overview';

const Marketing = lazy(() => import('@/pages/Marketing'));
const Sales = lazy(() => import('@/pages/Sales'));
const Products = lazy(() => import('@/pages/Products'));
const Market = lazy(() => import('@/pages/Market'));
const Content = lazy(() => import('@/pages/Content'));
const Agents = lazy(() => import('@/pages/Agents'));
const Reports = lazy(() => import('@/pages/Reports'));
const NotFound = lazy(() => import('@/pages/NotFound'));

const Loading = () => <div className="loading" role="status">جارٍ التحميل…</div>;

export default function App() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Overview />} />
          <Route path="marketing" element={<Marketing />} />
          <Route path="sales" element={<Sales />} />
          <Route path="products" element={<Products />} />
          <Route path="market" element={<Market />} />
          <Route path="content" element={<Content />} />
          <Route path="agents" element={<Agents />} />
          <Route path="reports" element={<Reports />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
