import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, TrendingUp, LineChart, PieChart, Newspaper, BrainCircuit, Settings, Globe } from 'lucide-react';

const Sidebar = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Market Screener', path: '/screener', icon: TrendingUp },
    { name: 'Stocks & ETFs', path: '/assets/stocks', icon: LineChart },
    { name: 'Mutual Funds', path: '/assets/funds', icon: PieChart },
    { name: 'Commodities', path: '/assets/commodities', icon: Globe },
    { name: 'AI Insights', path: '/ai-insights', icon: BrainCircuit },
    { name: 'News Feed', path: '/news', icon: Newspaper },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 bg-slate-950 border-r border-slate-800 h-screen fixed left-0 top-0 z-20">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
          <TrendingUp className="text-white w-5 h-5" />
        </div>
        <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
          FinSight AI
        </span>
      </div>

      <nav className="flex-1 px-4 space-y-2 mt-4">
        {navItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
              isActive(item.path)
                ? 'bg-blue-600/10 text-blue-400 font-medium border border-blue-600/20'
                : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-900">
        <button className="flex items-center gap-3 px-4 py-3 w-full text-slate-400 hover:text-slate-200 transition-colors">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;