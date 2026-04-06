import React from 'react';
import { Star, TrendingUp, TrendingDown } from 'lucide-react';
import { useMarketStore, useUIStore } from '../store/useStore';
import { formatCurrency, formatPercent, cn } from '../lib/utils';

export const Watchlist = () => {
  const { watchlist, removeFromWatchlist } = useMarketStore();
  const { setSelectedSymbol, selectedSymbol } = useUIStore();

  // Mock data for now
  const mockData = watchlist.map(symbol => ({
    symbol,
    price: Math.random() * 50000,
    change: (Math.random() * 10) - 5,
  }));

  return (
    <div className="bg-terminal-surface border border-terminal-border rounded-2xl h-full flex flex-col">
      <div className="p-6 border-b border-terminal-border flex items-center justify-between">
        <h3 className="font-bold text-lg">Watchlist</h3>
        <span className="text-xs text-gray-500 font-mono">{watchlist.length} Assets</span>
      </div>
      
      <div className="flex-1 overflow-y-auto p-2 space-y-1">
        {mockData.map((item) => (
          <button
            key={item.symbol}
            onClick={() => setSelectedSymbol(item.symbol)}
            className={cn(
              "w-full flex items-center justify-between p-3 rounded-xl transition-all group",
              selectedSymbol === item.symbol 
                ? "bg-terminal-border border-l-4 border-l-market-up" 
                : "hover:bg-terminal-border/50"
            )}
          >
            <div className="flex items-center gap-3">
              <Star className={cn("w-4 h-4", selectedSymbol === item.symbol ? "text-yellow-500 fill-yellow-500" : "text-gray-600")} />
              <div className="text-left">
                <p className="font-bold text-sm">{item.symbol}</p>
                <p className="text-[10px] text-gray-500 font-mono">Vol: 1.2B</p>
              </div>
            </div>
            <div className="text-right">
              <p className="font-mono text-sm font-bold">{formatCurrency(item.price)}</p>
              <div className={cn(
                "flex items-center justify-end gap-1 text-[10px] font-bold",
                item.change >= 0 ? "text-market-up" : "text-market-down"
              )}>
                {item.change >= 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                {formatPercent(Math.abs(item.change))}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
