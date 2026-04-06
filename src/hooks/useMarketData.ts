import { useQuery } from '@tanstack/react-query';
import { fetchHistoricalData } from '../services/marketService';

export const useMarketData = (symbol: string, timeframe: string) => {
  return useQuery({
    queryKey: ['marketData', symbol, timeframe],
    queryFn: () => fetchHistoricalData(symbol, timeframe),
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
    refetchInterval: 1000 * 60, // Refetch every minute
  });
};
