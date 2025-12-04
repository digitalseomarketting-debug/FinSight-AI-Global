import React, { useState } from 'react';
import { Search, Bell, User } from 'lucide-react';

const Header = () => {
  const [searchFocus, setSearchFocus] = useState(false);

  return (
    <header className="h-16 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 fixed top-0 right-0 left-0 md:left-64 z-10 px-6 flex items-center justify-between">
      <div className="flex-1 max-w-xl">
        <div className={`relative flex items-center transition-all duration-300 ${searchFocus ? 'scale-105' : ''}`}>
          <Search className="absolute left-3 text-slate-500 w-4 h-4" />
          <input 
            type="text" 
            placeholder="Search stocks, ETFs, funds (e.g., AAPL, RELIANCE)..." 
            className="w-full bg-slate-900 border border-slate-700 text-slate-200 pl-10 pr-4 py-2 rounded-full focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 placeholder-slate-500 text-sm transition-all"
            onFocus={() => setSearchFocus(true)}
            onBlur={() => setSearchFocus(false)}
          />
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button className="relative p-2 text-slate-400 hover:text-blue-400 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <div className="h-8 w-8 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xs cursor-pointer shadow-lg shadow-blue-500/20">
          JD
        </div>
      </div>
    </header>
  );
};

export default Header;