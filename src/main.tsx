import React from 'react';
import ReactDOM from 'react-dom/client';
import '@/fonts';
import './styles/global.css';
import App from './App';
import { StoreProvider } from './context/store';
import { AppRouter } from './router';
import { installBrandFonts } from './brand';

installBrandFonts();


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <AppRouter>
      <StoreProvider>
        <App />
      </StoreProvider>
    </AppRouter>
  </React.StrictMode>,
);
