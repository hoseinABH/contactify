import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Common components
import { Layout } from '@components';
// Providers
import { BrowserRouter } from 'react-router';
// App Entry Point
import Routes from './routes.tsx';
// Styles
import './global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Layout>
        <Routes />
      </Layout>
    </BrowserRouter>
  </StrictMode>,
);
