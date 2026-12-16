/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig(({ mode }) => ({
  // وضع المعاينة يستخدم مسارات نسبية ليعمل من أي رابط استضافة
  base: mode === 'artifact' ? './' : '/',
  plugins: [react()],
  resolve: {
    alias: [
      // وضع المعاينة: الخطوط من Google Fonts بدل الملفات المحلية
      ...(mode === 'artifact' ? [{ find: '@/fonts', replacement: fileURLToPath(new URL('./src/fonts.preview.ts', import.meta.url)) }] : []),
      { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
    ],
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (/node_modules[\\/](recharts|d3-|victory-vendor)/.test(id)) return 'charts';
          if (/node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/.test(id)) return 'vendor';
        },
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: false,
  },
}));
