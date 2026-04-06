import { Candle } from '../types';

// In a real app, this would be an API call to Polygon, Binance, etc.
// For now, we simulate a high-performance data fetcher.
export const fetchHistoricalData = async (symbol: string, timeframe: string): Promise<Candle[]> => {
  // Simulate network latency
  await new Promise(resolve => setTimeout(resolve, 800));

  const data: Candle[] = [];
  let currentPrice = symbol.includes('BTC') ? 64000 : symbol.includes('ETH') ? 3400 : 180;
  const now = Math.floor(Date.now() / 1000);
  
  // Determine interval in seconds
  let interval = 3600; // 1H default
  if (timeframe === '1m') interval = 60;
  if (timeframe === '5m') interval = 300;
  if (timeframe === '1D') interval = 86400;

  const count = 200; // Number of candles to return

  for (let i = 0; i < count; i++) {
    const time = now - (count - i) * interval;
    const volatility = currentPrice * 0.01;
    const open = currentPrice;
    const close = currentPrice + (Math.random() * volatility - volatility / 2);
    const high = Math.max(open, close) + Math.random() * (volatility / 4);
    const low = Math.min(open, close) - Math.random() * (volatility / 4);
    
    data.push({
      time: time as any, // Lightweight charts handles unix timestamps
      open,
      high,
      low,
      close,
      volume: Math.random() * 1000000
    });
    
    currentPrice = close;
  }

  return data;
};
