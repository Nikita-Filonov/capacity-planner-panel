import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { bootstrap } from '@/app';
import { AppRouter } from '@/app/router';
import { AppThemeProvider } from '@/app/providers/theme';
import { QueryClientProvider } from '@/app/providers/query';

(async () => {
  await bootstrap();
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <AppThemeProvider>
        <QueryClientProvider>
          <AppRouter />
        </QueryClientProvider>
      </AppThemeProvider>
    </StrictMode>,
  );
})();
