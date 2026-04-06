import React, { useEffect, useRef } from 'react';
import { createChart, ColorType, CandlestickSeries } from 'lightweight-charts';
import { useUIStore } from '../store/useStore';
import { useMarketData } from '../hooks/useMarketData';
import { cn } from '../lib/utils';
import { Loader2, Maximize2, RefreshCw } from 'lucide-react';

const TIMEFRAMES = ['1m', '5m', '1H', '1D'];

export const AdvancedChart = () => {
  const chartContainerRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<any>(null);
  const seriesRef = useRef<any>(null);
  const { selectedSymbol, activeTimeframe, setActiveTimeframe } = useUIStore();
  
  const { data, isLoading, isError } = useMarketData(selectedSymbol, activeTimeframe);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const handleResize = () => {
      chartRef.current?.applyOptions({ 
        width: chartContainerRef.current?.clientWidth,
        height: chartContainerRef.current?.clientHeight 
      });
    };

    const chart = createChart(chartContainerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: 'transparent' },
        textColor: '#a3a3a3',
      },
      grid: {
        vertLines: { color: '#262626' },
        horzLines: { color: '#262626' },
      },
      width: chartContainerRef.current.clientWidth,
      height: chartContainerRef.current.clientHeight,
      timeScale: {
        borderColor: '#262626',
        timeVisible: true,
        secondsVisible: false,
      },
      handleScroll: {
        mouseWheel: true,
        pressedMouseMove: true,
        horzTouchDrag: true,
        vertTouchDrag: true,
      },
      handleScale: {
        axisPressedMouseMove: true,
        mouseWheel: true,
        pinch: true,
      },
    });

    const candlestickSeries = chart.addSeries(CandlestickSeries, {
      upColor: '#10b981',
      downColor: '#ef4444',
      borderVisible: false,
      wickUpColor: '#10b981',
      wickDownColor: '#ef4444',
    });

    chartRef.current = chart;
    seriesRef.current = candlestickSeries;

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      chart.remove();
    };
  }, []);

  useEffect(() => {
    if (data && seriesRef.current) {
      seriesRef.current.setData(data);
      chartRef.current?.timeScale().fitContent();
    }
  }, [data]);

  const handleResetZoom = () => {
    chartRef.current?.timeScale().fitContent();
  };

  return (
    <div className="w-full h-full relative bg-terminal-surface rounded-2xl border border-terminal-border overflow-hidden p-4 flex flex-col">
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-4">
          <h2 className="text-2xl font-bold tracking-tight">{selectedSymbol}</h2>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-market-up font-mono font-bold">+1.24%</span>
            <span className="text-gray-500">{activeTimeframe}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button 
            onClick={handleResetZoom}
            className="p-2 bg-terminal-bg border border-terminal-border rounded-xl text-gray-400 hover:text-market-up hover:border-market-up transition-all"
            title="Reset Zoom"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          <div className="flex bg-terminal-bg p-1 rounded-xl border border-terminal-border">
            {TIMEFRAMES.map((tf) => (
              <button
                key={tf}
                onClick={() => setActiveTimeframe(tf)}
                className={cn(
                  "px-3 py-1 rounded-lg text-xs font-bold transition-all",
                  activeTimeframe === tf 
                    ? "bg-terminal-border text-market-up shadow-sm" 
                    : "text-gray-500 hover:text-gray-300"
                )}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 relative">
        {isLoading && (
          <div className="absolute inset-0 z-20 bg-terminal-surface/50 backdrop-blur-sm flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <Loader2 className="w-8 h-8 text-market-up animate-spin" />
              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Loading Market Data...</p>
            </div>
          </div>
        )}
        
        {isError && (
          <div className="absolute inset-0 z-20 bg-terminal-surface/50 backdrop-blur-sm flex items-center justify-center">
            <p className="text-market-down font-bold">Failed to load market data</p>
          </div>
        )}

        <div ref={chartContainerRef} className="w-full h-full" />
      </div>
    </div>
  );
};
