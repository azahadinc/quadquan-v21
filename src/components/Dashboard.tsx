import React from 'react';
import { TrendingUp, TrendingDown, Activity, DollarSign, BarChart3, Clock } from 'lucide-react';
import { formatCurrency, formatPercent, cn } from '../lib/utils';

const StatCard = ({ title, value, change, icon: Icon, isPositive }: any) => (
  <div className="bg-terminal-surface border border-terminal-border p-6 rounded-2xl">
    <div className="flex items-center justify-between mb-4">
      <div className="p-2 bg-terminal-bg rounded-lg">
        <Icon className="w-5 h-5 text-gray-400" />
      </div>
      <div className={`flex items-center gap-1 text-xs font-bold ${isPositive ? 'text-market-up' : 'text-market-down'}`}>
        {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
        {change}%
      </div>
    </div>
    <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold tracking-tight">{value}</p>
  </div>
);

export const Dashboard = () => {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Portfolio Value" 
          value={formatCurrency(124500.42)} 
          change={4.2} 
          icon={DollarSign} 
          isPositive={true} 
        />
        <StatCard 
          title="Daily P&L" 
          value={formatCurrency(1240.15)} 
          change={1.2} 
          icon={Activity} 
          isPositive={true} 
        />
        <StatCard 
          title="Open Positions" 
          value="12" 
          change={2.5} 
          icon={BarChart3} 
          isPositive={false} 
        />
        <StatCard 
          title="Market Sentiment" 
          value="Greed" 
          change={68} 
          icon={Clock} 
          isPositive={true} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-terminal-surface border border-terminal-border rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">Market Overview</h3>
            <div className="flex gap-2">
              {['1H', '1D', '1W', '1M'].map((t) => (
                <button key={t} className="px-3 py-1 text-xs font-bold bg-terminal-bg border border-terminal-border rounded-lg hover:border-market-up transition-colors">
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="h-64 flex items-center justify-center text-gray-500 italic">
            Main Market Chart Placeholder (Integrated in Advanced Chart View)
          </div>
        </div>

        <div className="bg-terminal-surface border border-terminal-border rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-6">Recent Signals</h3>
          <div className="space-y-4">
            {[
              { symbol: 'BTC/USDT', type: 'BUY', confidence: 85, time: '2m ago' },
              { symbol: 'ETH/USDT', type: 'SELL', confidence: 72, time: '15m ago' },
              { symbol: 'AAPL', type: 'BUY', confidence: 91, time: '1h ago' },
              { symbol: 'TSLA', type: 'BUY', confidence: 64, time: '2h ago' },
            ].map((s, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-terminal-bg rounded-xl border border-terminal-border">
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-2 h-2 rounded-full",
                    s.type === 'BUY' ? 'bg-market-up' : 'bg-market-down'
                  )} />
                  <div>
                    <p className="font-bold text-sm">{s.symbol}</p>
                    <p className="text-[10px] text-gray-500 uppercase font-bold">{s.time}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={cn(
                    "text-xs font-bold",
                    s.type === 'BUY' ? 'text-market-up' : 'text-market-down'
                  )}>{s.type}</p>
                  <p className="text-[10px] text-gray-400">{s.confidence}% Conf.</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
