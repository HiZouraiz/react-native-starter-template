import { QueryClient } from '@tanstack/react-query';

/**
 * Global React Query client.
 *
 * Default configuration is tuned for mobile apps:
 * - staleTime: 5 minutes — avoids unnecessary refetches on tab focus
 * - gcTime: 10 minutes — keeps unused data in cache a bit longer
 * - retry: 2 — retries failed requests twice before surfacing the error
 * - refetchOnWindowFocus: false — not relevant in React Native
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 10,
      retry: 2,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});
