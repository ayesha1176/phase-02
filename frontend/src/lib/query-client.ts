import { QueryClient } from '@tanstack/react-query';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes - matches our caching strategy
      cacheTime: 10 * 60 * 1000, // 10 minutes
      retry: 1,
      retryDelay: (attemptIndex) => {
        // Exponential backoff: 1s, 2s, 4s
        return Math.min(1000 * 2 ** attemptIndex, 30000);
      },
      refetchOnWindowFocus: false, // Disable automatic refetch on window focus
      refetchOnReconnect: true,    // Refetch on reconnect
    },
    mutations: {
      retry: 1,
    },
  },
});

export { queryClient };