import { QueryClient } from '@tanstack/react-query';
// Types
import type { DefaultOptions } from '@tanstack/react-query';

const STALE_TIME = 5 * 60 * 1000;

const createDefaultOptions = (): DefaultOptions => ({
  queries: {
    staleTime: STALE_TIME,
    networkMode: 'offlineFirst',
    refetchOnWindowFocus: true,
    refetchOnReconnect: true,
    refetchOnMount: true,
    retry: 0,
  },
  mutations: {
    retry: 3,
  },
});

const createQueryClient = (): QueryClient =>
  new QueryClient({
    defaultOptions: createDefaultOptions(),
  });

const queryClient = createQueryClient();

export default queryClient;
