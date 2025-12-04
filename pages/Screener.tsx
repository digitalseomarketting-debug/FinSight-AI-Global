import React, { useState } from 'react';
import { MOCK_ASSETS } from '../services/mockData';
import { Filter, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { MarketRegion, AssetType } from '../types';

const Screener = () => {
  const [regionFilter, setRegionFilter] = useState<MarketRegion | 'ALL'>('ALL');
  const [typeFilter, setTypeFilter] = useState<AssetType | 'ALL'>('ALL');

  const filtered = MOCK_ASSETS.filter(asset => {
    if (regionFilter !== 'ALL' && asset.region !== regionFilter && asset.region !== 'GLOBAL') return false;
    if (typeFilter !== 'ALL' && asset.type !== typeFilter) return false;
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h1 className="text-2xl font-bold text-white">Market Screener</h1>
           <p className="text-slate-400 text-sm">Filter stocks, ETFs and commodities across India & US</p>
        </div>
        <div className="flex gap-3">
            <div className="relative">
                <select 
                  className="appearance-none bg-slate-900 border border-slate-700 text-slate-200 px-4 py-2 pr-8 rounded-lg focus:outline-none focus:border-blue-500 text-sm"
                  value={regionFilter}
                  onChange={(e) => setRegionFilter(e.target.value as any)}
                >
                    <option value="ALL">All Regions</option>
                    <option value="US">USA</option>
                    <option value="IN">India</option>
                </select>
                <ChevronDown className="absolute right-2 top-2.5 w-4 h-4 text-slate-500 pointer-events-none" />
            </div>
            <div className="relative">
                <select 
                  className="appearance-none bg-slate-900 border border-slate-700 text-slate-200 px-4 py-2 pr-8 rounded-lg focus:outline-none focus:border-blue-500 text-sm"
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value as any)}
                >
                    <option value="ALL">All Assets</option>
                    <option value="STOCK">Stocks</option>
                    <option value="ETF">ETFs</option>
                    <option value="COMMODITY">Commodities</option>
                </select>
                <ChevronDown className="absolute right-2 top-2.5 w-4 h-4 text-slate-500 pointer-events-none" />
            </div>
            <button className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2">
                <Filter className="w-4 h-4" /> Advanced
            </button>
        </div>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
        <table className="w-full text-left">
            <thead className="bg-slate-900 text-xs uppercase text-slate-500 font-medium">
                <tr>
                    <th className="px-6 py-4">Symbol</th>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Price</th>
                    <th className="px-6 py-4">Change</th>
                    <th className="px-6 py-4 hidden md:table-cell">Market Cap</th>
                    <th className="px-6 py-4 hidden md:table-cell">Sector</th>
                    <th className="px-6 py-4 text-right">Rating</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
                {filtered.map(asset => (
                    <tr key={asset.id} className="hover:bg-slate-800/50 transition-colors group">
                        <td className="px-6 py-4">
                            <Link to={`/asset/${asset.id}`} className="font-bold text-blue-400 hover:underline">
                                {asset.symbol}
                            </Link>
                            <span className="ml-2 text-[10px] px-1.5 py-0.5 bg-slate-800 text-slate-400 rounded border border-slate-700">
                                {asset.region}
                            </span>
                        </td>
                        <td className="px-6 py-4 text-slate-300 font-medium">{asset.name}</td>
                        <td className="px-6 py-4 font-mono text-slate-200">{asset.price.toLocaleString()}</td>
                        <td className={`px-6 py-4 font-mono ${asset.change >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                            {asset.change > 0 ? '+' : ''}{asset.changePercent}%
                        </td>
                        <td className="px-6 py-4 text-slate-400 hidden md:table-cell">{asset.marketCap || '-'}</td>
                        <td className="px-6 py-4 text-slate-400 hidden md:table-cell">{asset.sector || '-'}</td>
                        <td className="px-6 py-4 text-right">
                            <span className={`inline-block w-8 text-center py-1 rounded text-xs font-bold ${
                                (asset.riskScore || 5) < 4 ? 'bg-emerald-500/20 text-emerald-400' : 'bg-yellow-500/20 text-yellow-400'
                            }`}>
                                {(asset.riskScore || 5) < 4 ? 'BUY' : 'HOLD'}
                            </span>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        {filtered.length === 0 && (
            <div className="p-8 text-center text-slate-500">
                No assets found matching filters.
            </div>
        )}
      </div>
    </div>
  );
};

export default Screener;