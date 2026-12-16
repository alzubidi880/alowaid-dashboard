import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="empty big">
      <h1>الصفحة غير موجودة</h1>
      <p className="muted">ربما تم نقل الصفحة أو أن الرابط غير صحيح.</p>
      <Link to="/" className="btn primary">العودة للرئيسية</Link>
    </div>
  );
}
