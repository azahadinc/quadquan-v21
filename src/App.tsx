import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Topbar } from './components/Topbar';
import { Dashboard } from './components/Dashboard';
import { AdvancedChart } from './components/AdvancedChart';
import { Watchlist } from './components/Watchlist';
import { SignalsModule } from './components/SignalsModule';
import { PortfolioManager } from './components/PortfolioManager';
import { MarketScreener } from './components/MarketScreener';
import { useUIStore } from './store/useStore';
import { cn } from './lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const queryClient = new QueryClient();

export default function App() {
  const { activeTab, isSidebarOpen } = useUIStore();

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'chart':
        return <AdvancedChart />;
      case 'screener':
        return <MarketScreener />;
      case 'signals':
        return <SignalsModule />;
      case 'portfolio':
        return <PortfolioManager />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-terminal-bg flex">
        <Sidebar />
        
        <main 
          className={cn(
            "flex-1 flex flex-col transition-all duration-300",
            isSidebarOpen ? "ml-64" : "ml-20"
          )}
        >
          <Topbar />
          
          <div className="p-8 flex-1 overflow-hidden flex gap-8">
            <div className="flex-1 overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="h-full"
                >
                  {renderContent()}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="w-80 hidden xl:block">
              <Watchlist />
            </div>
          </div>
        </main>
      </div>
    </QueryClientProvider>
  );
}
