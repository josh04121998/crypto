import { useQuery } from '@tanstack/react-query';

import { getChainSummary } from '@keetacash/keeta';

export function useKeetaHello() {
  return useQuery({
    queryKey: ['keeta', 'hello'],
    queryFn: () => getChainSummary('test'),
  });
}
