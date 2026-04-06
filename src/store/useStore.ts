import { create } from 'zustand';

interface UIState {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedSymbol: string;
  setSelectedSymbol: (symbol: string) => void;
  activeTimeframe: string;
  setActiveTimeframe: (timeframe: string) => void;
  isSidebarOpen: boolean;
  toggleSidebar: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  activeTab: 'dashboard',
  setActiveTab: (tab) => set({ activeTab: tab }),
  selectedSymbol: 'BTC/USDT',
  setSelectedSymbol: (symbol) => set({ selectedSymbol: symbol }),
  activeTimeframe: '1H',
  setActiveTimeframe: (timeframe) => set({ activeTimeframe: timeframe }),
  isSidebarOpen: true,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
}));

interface MarketState {
  watchlist: string[];
  addToWatchlist: (symbol: string) => void;
  removeFromWatchlist: (symbol: string) => void;
}

export const useMarketStore = create<MarketState>((set) => ({
  watchlist: ['BTC/USDT', 'ETH/USDT', 'AAPL', 'TSLA', 'EUR/USD', 'GOLD'],
  addToWatchlist: (symbol) => set((state) => ({ 
    watchlist: state.watchlist.includes(symbol) ? state.watchlist : [...state.watchlist, symbol] 
  })),
  removeFromWatchlist: (symbol) => set((state) => ({ 
    watchlist: state.watchlist.filter((s) => s !== symbol) 
  })),
}));
