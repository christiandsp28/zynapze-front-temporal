import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@styles/App.css';
import { AppRouter } from './routes/router';
import { AuthProvider } from '@app/providers/AuthProvider';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  </StrictMode>,
);
