// بيئة المعاينة: نفس الخطوط من Google Fonts (المسموح بها في إطار المعاينة)
// يحل محل src/fonts.ts تلقائيًا عند البناء بوضع artifact (انظر vite.config.ts)
const link = document.createElement('link');
link.rel = 'stylesheet';
link.href = 'https://fonts.googleapis.com/css2?family=El+Messiri:wght@600;700&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap';
document.head.appendChild(link);
export {};
