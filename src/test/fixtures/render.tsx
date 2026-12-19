import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  MutationCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import type { ReactElement } from 'react';
import { vi } from 'vitest';
import { AppThemeProvider } from '@/app/providers/theme';
import { NotificationsProvider } from '@/app/providers/notify';
import { SettingsManager } from '@/shared/config/settings';
import { handleHTTPError } from '@/shared/libs/api';
import { createDemoApi } from '@/test/fixtures/api';

const fetchMock = vi.fn<typeof fetch>();

export const installApi = async () => {
  const api = createDemoApi();
  vi.stubGlobal('fetch', fetchMock);
  fetchMock.mockImplementation(async (input, init) => {
    const request =
      input instanceof Request
        ? input
        : new Request(new URL(String(input), window.location.origin), init);
    const payload = request.body ? await request.clone().json() : undefined;
    const reply = api.handle(request.method, new URL(request.url), payload);
    return reply.body === undefined
      ? new Response(null, { status: reply.status })
      : Response.json(reply.body, { status: reply.status });
  });
  await SettingsManager.setup();
  return api;
};

export const renderPage = (
  path: string,
  url: string,
  element: ReactElement,
) => {
  const router = createMemoryRouter(
    [
      { path, element },
      { path: '*', element: <div>Destination</div> },
    ],
    { initialEntries: [url] },
  );
  const queryClient = new QueryClient({
    mutationCache: new MutationCache({ onError: handleHTTPError }),
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });
  return {
    ...render(
      <AppThemeProvider>
        <NotificationsProvider>
          <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
          </QueryClientProvider>
        </NotificationsProvider>
      </AppThemeProvider>,
    ),
    user: userEvent.setup(),
    router,
    queryClient,
  };
};
