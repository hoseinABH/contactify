import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Common components
import { Layout } from '@components';
// Configs
import queryClient from '@configs/react-query.ts';
// Providers
import { QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router';
// App Entry Point
import Routes from './routes.tsx';
// Styles
import './global.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <Layout>
          <Routes />
        </Layout>
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
);
