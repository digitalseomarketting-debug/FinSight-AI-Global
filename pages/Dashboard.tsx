import React, { useEffect, useState } from 'react';
import { ArrowUpRight, ArrowDownRight, Zap, Globe, TrendingUp } from 'lucide-react';
import { MOCK_ASSETS, generateMockHistory } from '../services/mockData';
import { getGeneralMarketInsights } from '../services/geminiService';
import AssetChart from '../components/AssetChart';
import { Asset, AssetType } from '../types';
import { Link } from 'react-router-dom';

const MarketCard: React.FC<{ asset: Asset }> = ({ asset }) => {
  const isPositive = asset.change >= 0;
  return (
    <Link to={`/asset/${asset.id}`} className="block">
      <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl hover:border-slate-600 transition-all cursor-pointer group">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h4 className="font-bold text-slate-100 group-hover:text-blue-400 transition-colors">{asset.symbol}</h4>
            <p className="text-xs text-slate-500 truncate max-w-[120px]">{asset.name}</p>
          </div>
          <span className={`text-xs px-2 py-1 rounded-full ${isPositive ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
            {isPositive ? '+' : ''}{asset.changePercent}%
          </span>
        </div>
        <div className="flex items-end justify-between">
          <span className="text-xl font-mono text-slate-200">{asset.price.toLocaleString()}</span>
          {isPositive ? <ArrowUpRight className="w-4 h-4 text-emerald-500" /> : <ArrowDownRight className="w-4 h-4 text-red-500" />}
        </div>
      </div>
    </Link>
  );
};

const Dashboard = () => {
  const [insight, setInsight] = useState<string>("Loading market AI analysis...");
  const [chartData] = useState(generateMockHistory(510)); // Mock SPY data

  useEffect(() => {
    getGeneralMarketInsights().then(setInsight);
  }, []);

  const stocks = MOCK_ASSETS.filter(a => a.type === AssetType.STOCK).slice(0, 3);
  const commodities = MOCK_ASSETS.filter(a => a.type === AssetType.COMMODITY).slice(0, 2);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Hero / AI Insight */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-gradient-to-br from-blue-900/20 to-slate-900 border border-blue-900/50 rounded-2xl p-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
            <Zap className="w-32 h-32 text-blue-400" />
          </div>
          <div className="relative z-10">
            <h2 className="flex items-center gap-2 text-blue-400 font-bold mb-3">
              <Zap className="w-5 h-5" /> Gemini AI Market Pulse
            </h2>
            <div className="text-slate-300 leading-relaxed text-sm md:text-base whitespace-pre-line font-medium">
              {insight}
            </div>
            <div className="mt-6 flex gap-3">
              <button className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-medium transition-colors shadow-lg shadow-blue-600/20">
                Full AI Report
              </button>
              <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-sm font-medium transition-colors border border-slate-700">
                Configure Alerts
              </button>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 flex flex-col justify-center items-center text-center">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mb-4">
                <Globe className="w-8 h-8 text-emerald-400" />
            </div>
            <h3 className="text-slate-100 font-bold text-lg">Global Portfolio</h3>
            <p className="text-slate-500 text-sm mb-4">Net Worth</p>
            <span className="text-3xl font-mono font-bold text-white mb-2">$124,592.00</span>
            <span className="text-emerald-400 text-sm flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" /> +$1,240 (1.2%) Today
            </span>
        </div>
      </div>

      {/* Market Tickers */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-500" /> Market Movers
          </h3>
          <span className="text-xs text-slate-500">Real-time Data</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {MOCK_ASSETS.slice(0, 5).map(asset => (
            <MarketCard key={asset.id} asset={asset} />
          ))}
        </div>
      </div>

      {/* Main Chart Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
           <AssetChart data={chartData} />
        </div>
        <div className="space-y-4">
            <h3 className="text-slate-400 font-medium text-sm uppercase tracking-wider">Top Commodities</h3>
            {commodities.map(c => (
                 <Link to={`/asset/${c.id}`} key={c.id} className="flex items-center justify-between p-4 bg-slate-900/50 border border-slate-800 rounded-xl hover:bg-slate-800 transition-colors">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-500 font-bold text-xs">
                            {c.symbol.substring(0,2)}
                        </div>
                        <div>
                            <div className="font-bold text-slate-200">{c.name}</div>
                            <div className="text-xs text-slate-500">Global Futures</div>
                        </div>
                    </div>
                    <div className="text-right">
                        <div className="font-mono text-slate-200">{c.price}</div>
                        <div className={`text-xs ${c.change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                            {c.change > 0 ? '+' : ''}{c.changePercent}%
                        </div>
                    </div>
                 </Link>
            ))}
             <div className="p-4 bg-gradient-to-br from-indigo-900/20 to-purple-900/20 border border-indigo-500/30 rounded-xl mt-4">
                <h4 className="text-indigo-400 font-bold mb-2 text-sm">Pro Tip</h4>
                <p className="text-xs text-slate-400">
                    Diversify your portfolio by adding Indian ETFs like NIFTYBEES. They show a 0.8 correlation with emerging markets.
                </p>
             </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;