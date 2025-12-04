export enum MarketRegion {
  US = 'US',
  IN = 'IN',
  GLOBAL = 'GLOBAL'
}

export enum AssetType {
  STOCK = 'STOCK',
  ETF = 'ETF',
  MUTUAL_FUND = 'MUTUAL_FUND',
  COMMODITY = 'COMMODITY',
  CRYPTO = 'CRYPTO'
}

export interface MarketDataPoint {
  date: string;
  price: number;
  volume: number;
}

export interface Asset {
  id: string;
  symbol: string;
  name: string;
  type: AssetType;
  region: MarketRegion;
  price: number;
  change: number;
  changePercent: number;
  marketCap?: string;
  peRatio?: number;
  sector?: string;
  riskScore?: number; // 1-10
}

export interface NewsItem {
  id: number;
  title: string;
  source: string;
  time: string;
  sentiment: 'positive' | 'negative' | 'neutral';
  url: string;
}

export interface AIAnalysisResult {
  summary: string;
  technicalOutlook: string;
  riskAssessment: string;
  priceForecast: string;
  loading: boolean;
  error?: string;
}

export interface PortfolioItem {
  assetId: string;
  quantity: number;
  avgPrice: number;
}