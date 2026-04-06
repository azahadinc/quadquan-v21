import React from 'react';
import { 
  LayoutDashboard, 
  LineChart, 
  Search, 
  Bell, 
  Briefcase, 
  Settings, 
  Menu, 
  X,
  TrendingUp,
  Zap
} from 'lucide-react';
import { useUIStore } from '../store/useStore';
import { cn } from '../lib/utils';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'screener', label: 'Market Screener', icon: Search },
  { id: 'chart', label: 'Advanced Chart', icon: LineChart },
  { id: 'signals', label: 'Signals', icon: Zap },
  { id: 'portfolio', label: 'Portfolio', icon: Briefcase },
];

export const Sidebar = () => {
  const { activeTab, setActiveTab, isSidebarOpen, toggleSidebar } = useUIStore();

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-full bg-terminal-surface border-r border-terminal-border transition-all duration-300 z-50",
        isSidebarOpen ? "w-64" : "w-20"
      )}
    >
      <div className="flex items-center justify-between p-6 border-b border-terminal-border">
        {isSidebarOpen && (
          <div className="flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-market-up" />
            <span className="font-bold text-xl tracking-tighter">QUADQUAN</span>
          </div>
        )}
        <button 
          onClick={toggleSidebar}
          className="p-2 hover:bg-terminal-border rounded-lg transition-colors"
        >
          {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5 mx-auto" />}
        </button>
      </div>

      <nav className="mt-6 px-3 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={cn(
              "w-full flex items-center gap-4 p-3 rounded-xl transition-all group",
              activeTab === item.id 
                ? "bg-market-up/10 text-market-up" 
                : "text-gray-400 hover:bg-terminal-border hover:text-gray-100"
            )}
          >
            <item.icon className={cn("w-6 h-6", activeTab === item.id ? "text-market-up" : "group-hover:text-gray-100")} />
            {isSidebarOpen && <span className="font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      <div className="absolute bottom-6 left-0 w-full px-3 space-y-2">
        <button className="w-full flex items-center gap-4 p-3 text-gray-400 hover:bg-terminal-border hover:text-gray-100 rounded-xl transition-all">
          <Settings className="w-6 h-6" />
          {isSidebarOpen && <span className="font-medium">Settings</span>}
        </button>
      </div>
    </aside>
  );
};
