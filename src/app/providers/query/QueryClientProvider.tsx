import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider as LibQueryClientProvider,
} from '@tanstack/react-query';
import type { FC, PropsWithChildren } from 'react';

const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: console.log }),
  mutationCache: new MutationCache({ onError: console.log }),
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
