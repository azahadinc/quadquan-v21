import React from 'react';
import { Briefcase, TrendingUp, TrendingDown, PieChart, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { formatCurrency, formatPercent, cn } from '../lib/utils';

const positions = [
  { symbol: 'BTC/USDT', qty: 0.45, avgPrice: 58200.00, currentPrice: 64200.50, pnl: 2700.22, pnlPercent: 10.31 },
  { symbol: 'ETH/USDT', qty: 4.2, avgPrice: 3200.00, currentPrice: 3450.20, pnl: 1050.84, pnlPercent: 7.82 },
  { symbol: 'SOL/USDT', qty: 25, avgPrice: 152.00, currentPrice: 145.80, pnl: -155.00, pnlPercent: -4.08 },
  { symbol: 'AAPL', qty: 10, avgPrice: 175.00, currentPrice: 182.40, pnl: 74.00, pnlPercent: 4.23 },
];

export const PortfolioManager = () => {
  const totalPnl = positions.reduce((acc, pos) => acc + pos.pnl, 0);
  const isPnlPositive = totalPnl >= 0;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-terminal-surface border border-terminal-border rounded-2xl p-8 flex items-center justify-between">
          <div>
            <h2 className="text-gray-500 font-medium mb-2">Total Unrealized P&L</h2>
            <div className="flex items-baseline gap-4">
              <p className={cn(
                "text-5xl font-bold tracking-tighter",
                isPnlPositive ? "text-market-up" : "text-market-down"
              )}>
                {isPnlPositive ? '+' : ''}{formatCurrency(totalPnl)}
              </p>
              <span className={cn(
                "text-xl font-bold",
                isPnlPositive ? "text-market-up" : "text-market-down"
              )}>
                {isPnlPositive ? <ArrowUpRight className="inline w-6 h-6" /> : <ArrowDownRight className="inline w-6 h-6" />}
                4.2%
              </span>
            </div>
          </div>
          <div className="hidden md:block">
            <PieChart className="w-24 h-24 text-gray-700" />
          </div>
        </div>

        <div className="bg-terminal-surface border border-terminal-border rounded-2xl p-8">
          <h3 className="text-gray-500 font-medium mb-4">Account Balance</h3>
          <p className="text-3xl font-bold mb-2">{formatCurrency(124500.42)}</p>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span className="bg-terminal-bg px-2 py-0.5 rounded border border-terminal-border">Margin: 2.5x</span>
            <span>Available: {formatCurrency(45000)}</span>
          </div>
        </div>
      </div>

      <div className="bg-terminal-surface border border-terminal-border rounded-2xl overflow-hidden">
        <div className="p-6 border-b border-terminal-border flex items-center justify-between bg-terminal-surface/50">
          <h3 className="font-bold text-lg">Open Positions</h3>
          <button className="text-xs font-bold text-market-up hover:underline">Close All Positions</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-500 text-xs uppercase font-bold border-b border-terminal-border">
                <th className="px-6 py-4">Asset</th>
                <th className="px-6 py-4">Quantity</th>
                <th className="px-6 py-4">Avg Price</th>
                <th className="px-6 py-4">Current Price</th>
                <th className="px-6 py-4">P&L</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-terminal-border">
              {positions.map((pos) => (
                <tr key={pos.symbol} className="hover:bg-terminal-bg/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-terminal-bg border border-terminal-border flex items-center justify-center text-[10px] font-bold">
                        {pos.symbol.slice(0, 2)}
                      </div>
                      <span className="font-bold">{pos.symbol}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-sm">{pos.qty}</td>
                  <td className="px-6 py-4 font-mono text-sm">{formatCurrency(pos.avgPrice)}</td>
                  <td className="px-6 py-4 font-mono text-sm">{formatCurrency(pos.currentPrice)}</td>
                  <td className="px-6 py-4">
                    <div className={cn(
                      "font-bold text-sm",
                      pos.pnl >= 0 ? "text-market-up" : "text-market-down"
                    )}>
                      {pos.pnl >= 0 ? '+' : ''}{formatCurrency(pos.pnl)}
                      <span className="ml-2 text-[10px]">({formatPercent(pos.pnlPercent)})</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="bg-terminal-border hover:bg-market-down hover:text-white px-4 py-1.5 rounded-lg text-xs font-bold transition-all">
                      Close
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
