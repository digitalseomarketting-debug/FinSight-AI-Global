import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { MOCK_ASSETS, generateMockHistory } from '../services/mockData';
import { analyzeAssetWithGemini } from '../services/geminiService';
import { Asset, AIAnalysisResult } from '../types';
import AssetChart from '../components/AssetChart';
import { ArrowUpRight, ArrowDownRight, Activity, ShieldAlert, Cpu, FileText } from 'lucide-react';

const AssetDetail = () => {
  const { id } = useParams();
  const [asset, setAsset] = useState<Asset | undefined>(undefined);
  const [history, setHistory] = useState<any[]>([]);
  const [analysis, setAnalysis] = useState<AIAnalysisResult | null>(null);

  useEffect(() => {
    // Simulate API Fetch
    const found = MOCK_ASSETS.find(a => a.id === id);
    if (found) {
      setAsset(found);
      setHistory(generateMockHistory(found.price));
      
      // Trigger AI
      setAnalysis({ summary: '', technicalOutlook: '', riskAssessment: '', priceForecast: '', loading: true });
      analyzeAssetWithGemini(found).then(setAnalysis);
    }
  }, [id]);

  if (!asset) return <div className="p-8 text-slate-400">Asset not found.</div>;

  const isPositive = asset.change >= 0;

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-3xl font-bold text-white">{asset.symbol}</h1>
            <span className="px-2 py-0.5 rounded text-xs font-bold bg-slate-800 text-slate-400 border border-slate-700">
              {asset.region} / {asset.type}
            </span>
          </div>
          <p className="text-slate-400 text-lg">{asset.name}</p>
        </div>
        <div className="text-right">
          <div className="text-4xl font-mono font-bold text-white mb-1">{asset.price.toLocaleString()}</div>
          <div className={`flex items-center justify-end gap-2 text-lg font-medium ${isPositive ? 'text-emerald-400' : 'text-red-400'}`}>
             {isPositive ? <ArrowUpRight className="w-5 h-5" /> : <ArrowDownRight className="w-5 h-5" />}
             {asset.change} ({asset.changePercent}%)
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Chart & Stats */}
        <div className="lg:col-span-2 space-y-6">
           <AssetChart data={history} color={isPositive ? '#10b981' : '#ef4444'} />
           
           {/* Fundamentals Grid */}
           <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                 <div className="text-xs text-slate-500 mb-1">Market Cap</div>
                 <div className="font-mono text-slate-200">{asset.marketCap || 'N/A'}</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                 <div className="text-xs text-slate-500 mb-1">P/E Ratio</div>
                 <div className="font-mono text-slate-200">{asset.peRatio || 'N/A'}</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                 <div className="text-xs text-slate-500 mb-1">Sector</div>
                 <div className="font-sans text-slate-200 truncate">{asset.sector || 'General'}</div>
              </div>
              <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl">
                 <div className="text-xs text-slate-500 mb-1">Vol (Avg)</div>
                 <div className="font-mono text-slate-200">2.4M</div>
              </div>
           </div>
        </div>

        {/* Right Column: AI Insights */}
        <div className="space-y-6">
           {/* Risk Score */}
           <div className="bg-slate-900 border border-slate-800 p-6 rounded-xl relative overflow-hidden">
              <div className="flex justify-between items-center mb-4">
                  <h3 className="font-bold text-slate-100 flex items-center gap-2">
                    <ShieldAlert className="w-5 h-5 text-indigo-400" /> Risk Score
                  </h3>
                  <span className={`text-xl font-bold ${
                      (asset.riskScore || 5) > 7 ? 'text-red-400' : (asset.riskScore || 5) > 4 ? 'text-yellow-400' : 'text-emerald-400'
                  }`}>
                      {asset.riskScore}/10
                  </span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${
                        (asset.riskScore || 5) > 7 ? 'bg-red-500' : (asset.riskScore || 5) > 4 ? 'bg-yellow-500' : 'bg-emerald-500'
                    }`} 
                    style={{ width: `${(asset.riskScore || 0) * 10}%` }}
                  ></div>
              </div>
              <p className="mt-4 text-xs text-slate-400">
                  Based on volatility, P/E deviation, and market sentiment over the last 30 days.
              </p>
           </div>

           {/* Gemini Analysis */}
           <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-blue-900/30 p-6 rounded-xl">
              <h3 className="font-bold text-blue-400 flex items-center gap-2 mb-4">
                <Cpu className="w-5 h-5" /> Gemini Analysis
              </h3>
              
              {analysis?.loading ? (
                  <div className="space-y-3 animate-pulse">
                      <div className="h-4 bg-slate-800 rounded w-3/4"></div>
                      <div className="h-4 bg-slate-800 rounded w-full"></div>
                      <div className="h-4 bg-slate-800 rounded w-5/6"></div>
                  </div>
              ) : (
                  <div className="space-y-4 text-sm text-slate-300">
                      <div className="p-3 bg-blue-900/10 border border-blue-900/20 rounded-lg">
                          <p className="font-medium text-slate-200 mb-1">Executive Summary</p>
                          <p className="leading-relaxed whitespace-pre-line">{analysis?.summary}</p>
                      </div>
                      
                      <div className="flex gap-4">
                          <div className="flex-1">
                              <span className="block text-xs text-slate-500 mb-1">Tech Outlook</span>
                              <span className="font-medium text-slate-200">{analysis?.technicalOutlook}</span>
                          </div>
                          <div className="flex-1">
                              <span className="block text-xs text-slate-500 mb-1">Forecast</span>
                              <span className="font-medium text-slate-200">{analysis?.priceForecast}</span>
                          </div>
                      </div>
                  </div>
              )}
           </div>

           <button className="w-full py-3 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 rounded-xl flex items-center justify-center gap-2 transition-colors">
               <FileText className="w-4 h-4" /> Download Full Report (PDF)
           </button>
        </div>
      </div>
    </div>
  );
};

export default AssetDetail;