import { Asset, AssetType, MarketRegion, NewsItem } from '../types';

export const MOCK_ASSETS: Asset[] = [
  // US Stocks
  { id: '1', symbol: 'AAPL', name: 'Apple Inc.', type: AssetType.STOCK, region: MarketRegion.US, price: 173.50, change: 2.15, changePercent: 1.25, marketCap: '2.7T', peRatio: 28.5, sector: 'Technology', riskScore: 3 },
  { id: '2', symbol: 'NVDA', name: 'NVIDIA Corp', type: AssetType.STOCK, region: MarketRegion.US, price: 875.20, change: -12.40, changePercent: -1.40, marketCap: '2.1T', peRatio: 75.2, sector: 'Semiconductors', riskScore: 7 },
  { id: '3', symbol: 'TSLA', name: 'Tesla Inc.', type: AssetType.STOCK, region: MarketRegion.US, price: 175.30, change: 5.20, changePercent: 3.05, marketCap: '550B', peRatio: 45.1, sector: 'Automotive', riskScore: 8 },
  
  // Indian Stocks
  { id: '4', symbol: 'RELIANCE.NS', name: 'Reliance Industries', type: AssetType.STOCK, region: MarketRegion.IN, price: 2950.00, change: 15.50, changePercent: 0.53, marketCap: '19.8T INR', peRatio: 28.1, sector: 'Energy', riskScore: 4 },
  { id: '5', symbol: 'HDFCBANK.NS', name: 'HDFC Bank', type: AssetType.STOCK, region: MarketRegion.IN, price: 1450.25, change: -5.00, changePercent: -0.34, marketCap: '11.2T INR', peRatio: 18.5, sector: 'Financials', riskScore: 2 },
  { id: '6', symbol: 'TCS.NS', name: 'Tata Consultancy Svcs', type: AssetType.STOCK, region: MarketRegion.IN, price: 4100.00, change: 42.00, changePercent: 1.03, marketCap: '14.5T INR', peRatio: 31.2, sector: 'Technology', riskScore: 3 },

  // ETFs
  { id: '7', symbol: 'SPY', name: 'SPDR S&P 500 ETF', type: AssetType.ETF, region: MarketRegion.US, price: 510.20, change: 3.10, changePercent: 0.61, riskScore: 3 },
  { id: '8', symbol: 'NIFTYBEES', name: 'Nippon India ETF Nifty', type: AssetType.ETF, region: MarketRegion.IN, price: 235.50, change: 1.20, changePercent: 0.51, riskScore: 3 },
  
  // Mutual Funds
  { id: '9', symbol: 'SBI-BLUECHIP', name: 'SBI Bluechip Fund', type: AssetType.MUTUAL_FUND, region: MarketRegion.IN, price: 85.40, change: 0.30, changePercent: 0.35, riskScore: 4 },
  
  // Commodities
  { id: '10', symbol: 'GC=F', name: 'Gold Futures', type: AssetType.COMMODITY, region: MarketRegion.GLOBAL, price: 2165.50, change: 12.30, changePercent: 0.57, riskScore: 2 },
  { id: '11', symbol: 'CL=F', name: 'Crude Oil', type: AssetType.COMMODITY, region: MarketRegion.GLOBAL, price: 78.40, change: -0.50, changePercent: -0.63, riskScore: 6 },
];

export const MOCK_NEWS: NewsItem[] = [
  { id: 1, title: "Fed Signals Potential Rate Cuts Later This Year", source: "Bloomberg", time: "2h ago", sentiment: "positive", url: "#" },
  { id: 2, title: "Reliance Announces New Green Energy Gigafactory", source: "Mint", time: "4h ago", sentiment: "positive", url: "#" },
  { id: 3, title: "Tech Sector Faces Headwinds Amid Regulation Concerns", source: "Reuters", time: "5h ago", sentiment: "negative", url: "#" },
  { id: 4, title: "Gold Reaches All-Time High on Global Uncertainty", source: "CNBC", time: "6h ago", sentiment: "neutral", url: "#" },
];

export const generateMockHistory = (basePrice: number, days: number = 30) => {
  const data = [];
  let currentPrice = basePrice * 0.9;
  for (let i = 0; i < days; i++) {
    const change = (Math.random() - 0.48) * (basePrice * 0.05); // Random walk
    currentPrice += change;
    data.push({
      date: new Date(Date.now() - (days - i) * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      price: parseFloat(currentPrice.toFixed(2)),
      volume: Math.floor(Math.random() * 1000000) + 500000
    });
  }
  return data;
};