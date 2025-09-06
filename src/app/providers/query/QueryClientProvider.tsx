import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider as LibQueryClientProvider,
} from '@tanstack/react-query';
import type { FC, PropsWithChildren } from 'react';
import { handleHTTPError } from '@/shared/libs/api';

const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: handleHTTPError }),
  mutationCache: new MutationCache({ onError: handleHTTPError }),
  defaultOptions: {
    queries: {
      staleTime: 60000,
      refetchOnWindowFocus: true,
    },
    mutations: { retry: 0 },
  },
});

export const QueryClientProvider: FC<PropsWithChildren> = ({ children }) => (
  <LibQueryClientProvider client={queryClient}>
    {children}
  </LibQueryClientProvider>
);
