import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { bootstrap } from '@/app';
import { AppRouter } from '@/app/router';
import { AppThemeProvider } from '@/app/providers/theme';
import { QueryClientProvider } from '@/app/providers/query';
import { NotificationsProvider } from '@/app/providers/notify';

(async () => {
  await bootstrap();
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <AppThemeProvider>
        <NotificationsProvider>
          <QueryClientProvider>
            <AppRouter />
          </QueryClientProvider>
        </NotificationsProvider>
      </AppThemeProvider>
    </StrictMode>,
  );
})();
