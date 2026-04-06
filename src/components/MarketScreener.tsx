import React, { useState } from 'react';
import { Search, Filter, ArrowUpDown, ChevronRight, BarChart2 } from 'lucide-react';
import { formatCurrency, formatPercent, cn } from '../lib/utils';

const mockAssets = [
  { symbol: 'BTC/USDT', name: 'Bitcoin', price: 64200.50, change: 2.4, volume: '42.5B', marketCap: '1.2T', sector: 'Crypto' },
  { symbol: 'ETH/USDT', name: 'Ethereum', price: 3450.20, change: -1.2, volume: '18.2B', marketCap: '410B', sector: 'Crypto' },
  { symbol: 'AAPL', name: 'Apple Inc.', price: 182.40, change: 0.8, volume: '85M', marketCap: '2.8T', sector: 'Tech' },
  { symbol: 'TSLA', name: 'Tesla, Inc.', price: 175.10, change: -4.5, volume: '120M', marketCap: '550B', sector: 'Auto' },
  { symbol: 'NVDA', name: 'NVIDIA Corp.', price: 875.30, change: 5.2, volume: '45M', marketCap: '2.1T', sector: 'Tech' },
  { symbol: 'MSFT', name: 'Microsoft Corp.', price: 415.20, change: 1.1, volume: '22M', marketCap: '3.1T', sector: 'Tech' },
  { symbol: 'SOL/USDT', name: 'Solana', price: 145.80, change: 8.4, volume: '5.2B', marketCap: '65B', sector: 'Crypto' },
  { symbol: 'GOLD', name: 'Gold Spot', price: 2150.40, change: 0.3, volume: '12B', marketCap: '14T', sector: 'Commodity' },
];

export const MarketScreener = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSector, setActiveSector] = useState('All');

  const sectors = ['All', 'Crypto', 'Tech', 'Auto', 'Commodity'];

  const filteredAssets = mockAssets.filter(asset => {
    const matchesSearch = asset.symbol.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         asset.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSector = activeSector === 'All' || asset.sector === activeSector;
    return matchesSearch && matchesSector;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Market Screener</h2>
          <p className="text-gray-500">Filter and scan assets based on performance and fundamentals.</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search assets..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="bg-terminal-surface border border-terminal-border rounded-xl py-2 pl-10 pr-4 text-sm w-64 focus:outline-none focus:border-market-up transition-all"
            />
          </div>
          <button className="p-2 bg-terminal-surface border border-terminal-border rounded-xl text-gray-400 hover:text-gray-100 transition-all">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {sectors.map((sector) => (
          <button
            key={sector}
            onClick={() => setActiveSector(sector)}
            className={cn(
              "px-4 py-1.5 rounded-full text-xs font-bold border transition-all whitespace-nowrap",
              activeSector === sector 
                ? "bg-market-up border-market-up text-white" 
                : "bg-terminal-surface border-terminal-border text-gray-400 hover:border-gray-600"
            )}
          >
            {sector}
          </button>
        ))}
      </div>

      <div className="bg-terminal-surface border border-terminal-border rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-500 text-xs uppercase font-bold border-b border-terminal-border">
                <th className="px-6 py-4">Asset</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">24h Change</th>
                <th className="px-6 py-4">Volume</th>
                <th className="px-6 py-4">Market Cap</th>
                <th className="px-6 py-4">Sector</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-terminal-border">
              {filteredAssets.map((asset) => (
                <tr key={asset.symbol} className="hover:bg-terminal-bg/50 transition-colors group cursor-pointer">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-terminal-bg border border-terminal-border flex items-center justify-center font-bold text-xs">
                        {asset.symbol.slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-bold">{asset.symbol}</p>
                        <p className="text-[10px] text-gray-500">{asset.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-sm font-bold">{formatCurrency(asset.price)}</td>
                  <td className="px-6 py-4">
                    <div className={cn(
                      "flex items-center gap-1 font-bold text-sm",
                      asset.change >= 0 ? "text-market-up" : "text-market-down"
                    )}>
                      {asset.change >= 0 ? '+' : ''}{asset.change}%
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-sm text-gray-400">{asset.volume}</td>
                  <td className="px-6 py-4 font-mono text-sm text-gray-400">{asset.marketCap}</td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-terminal-bg border border-terminal-border text-gray-500">
                      {asset.sector}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 hover:bg-terminal-border rounded-lg transition-all">
                      <ChevronRight className="w-4 h-4 text-gray-500" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
