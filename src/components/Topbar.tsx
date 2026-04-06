import React from 'react';
import { Search, Bell, User, Globe } from 'lucide-react';
import { useUIStore } from '../store/useStore';

export const Topbar = () => {
  const { selectedSymbol } = useUIStore();

  return (
    <header className="h-16 border-b border-terminal-border bg-terminal-surface/50 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-40">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-3">
          <span className="text-gray-400 text-sm font-medium uppercase tracking-wider">Active Symbol</span>
          <div className="bg-terminal-border px-3 py-1 rounded-lg border border-gray-700 flex items-center gap-2">
            <span className="font-bold text-gray-100">{selectedSymbol}</span>
            <div className="w-2 h-2 rounded-full bg-market-up animate-pulse" />
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4">
          {['S&P 500', 'NASDAQ', 'BTC', 'GOLD'].map((m) => (
            <div key={m} className="flex items-center gap-2 text-xs font-mono">
              <span className="text-gray-500">{m}</span>
              <span className="text-market-up">+0.42%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 group-focus-within:text-market-up transition-colors" />
          <input 
            type="text" 
            placeholder="Search symbols, news, signals..."
            className="bg-terminal-bg border border-terminal-border rounded-full py-2 pl-10 pr-4 text-sm w-64 focus:outline-none focus:border-market-up transition-all"
          />
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-400 hover:text-gray-100 transition-colors relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-market-up rounded-full border-2 border-terminal-surface" />
          </button>
          <button className="p-2 text-gray-400 hover:text-gray-100 transition-colors">
            <Globe className="w-5 h-5" />
          </button>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-market-up to-blue-500 flex items-center justify-center text-xs font-bold text-white cursor-pointer">
            AZ
          </div>
        </div>
      </div>
    </header>
  );
};
