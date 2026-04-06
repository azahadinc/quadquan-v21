import React from 'react';
import { Zap, Target, Shield, Clock, AlertTriangle } from 'lucide-react';
import { cn } from '../lib/utils';

const signals = [
  { id: '1', symbol: 'BTC/USDT', type: 'BUY', price: 64200.50, confidence: 92, timeframe: '1H', status: 'Active', time: '2m ago' },
  { id: '2', symbol: 'ETH/USDT', type: 'SELL', price: 3450.20, confidence: 78, timeframe: '15M', status: 'Active', time: '12m ago' },
  { id: '3', symbol: 'SOL/USDT', type: 'BUY', price: 145.80, confidence: 85, timeframe: '4H', status: 'Pending', time: '45m ago' },
  { id: '4', symbol: 'AAPL', type: 'BUY', price: 182.40, confidence: 94, timeframe: '1D', status: 'Active', time: '1h ago' },
  { id: '5', symbol: 'TSLA', type: 'SELL', price: 175.10, confidence: 62, timeframe: '1H', status: 'Expired', time: '3h ago' },
];

export const SignalsModule = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Trading Signals</h2>
          <p className="text-gray-500">AI-powered market opportunities with confidence scoring.</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-market-up/10 text-market-up px-4 py-2 rounded-xl text-sm font-bold border border-market-up/20 hover:bg-market-up/20 transition-all">
            Live Feed
          </button>
          <button className="bg-terminal-surface text-gray-400 px-4 py-2 rounded-xl text-sm font-bold border border-terminal-border hover:text-gray-100 transition-all">
            History
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {signals.map((signal) => (
          <div 
            key={signal.id}
            className="bg-terminal-surface border border-terminal-border rounded-2xl p-6 hover:border-gray-600 transition-all group"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center",
                  signal.type === 'BUY' ? 'bg-market-up/10 text-market-up' : 'bg-market-down/10 text-market-down'
                )}>
                  <Zap className="w-6 h-6" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl font-bold">{signal.symbol}</h3>
                    <span className="text-xs font-mono bg-terminal-bg px-2 py-0.5 rounded border border-terminal-border text-gray-400">
                      {signal.timeframe}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mt-1">
                    <span className={cn(
                      "text-sm font-bold",
                      signal.type === 'BUY' ? 'text-market-up' : 'text-market-down'
                    )}>{signal.type} @ {signal.price}</span>
                    <span className="text-xs text-gray-500 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {signal.time}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-8">
                <div className="text-center">
                  <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Confidence</p>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-terminal-bg rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full transition-all duration-1000",
                          signal.confidence > 80 ? 'bg-market-up' : signal.confidence > 60 ? 'bg-yellow-500' : 'bg-market-down'
                        )}
                        style={{ width: `${signal.confidence}%` }}
                      />
                    </div>
                    <span className="text-sm font-mono font-bold">{signal.confidence}%</span>
                  </div>
                </div>

                <div className="text-center">
                  <p className="text-[10px] text-gray-500 uppercase font-bold mb-1">Status</p>
                  <span className={cn(
                    "text-xs font-bold px-3 py-1 rounded-full border",
                    signal.status === 'Active' ? 'bg-market-up/10 border-market-up/20 text-market-up' :
                    signal.status === 'Pending' ? 'bg-yellow-500/10 border-yellow-500/20 text-yellow-500' :
                    'bg-gray-500/10 border-gray-500/20 text-gray-500'
                  )}>
                    {signal.status}
                  </span>
                </div>

                <button className="bg-market-up text-white px-6 py-2 rounded-xl font-bold text-sm hover:bg-emerald-600 transition-all shadow-lg shadow-market-up/20">
                  Execute Trade
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
