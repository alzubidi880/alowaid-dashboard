// تصدير CSV محلي (يعمل في المتصفح فقط دون أي رفع للبيانات)
export const toCsv = (rows: (string | number)[][]): string =>
  rows
    .map((r) =>
      r
        .map((v) => {
          const s = String(v);
          return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
        })
        .join(','),
    )
    .join('\n');

export function downloadCsv(filename: string, rows: (string | number)[][]) {
  // BOM لضمان ظهور العربية بشكل صحيح في Excel
  const blob = new Blob(['\uFEFF' + toCsv(rows)], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/** نسخ CSV إلى الحافظة — بديل للتنزيل في بيئات المعاينة التي تمنع التنزيل */
export async function copyCsv(rows: (string | number)[][]): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(toCsv(rows));
    return true;
  } catch {
    return false;
  }
}
