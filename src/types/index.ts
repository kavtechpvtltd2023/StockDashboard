export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  marketCap: number;
  volume: number;
  peRatio: number;
  dividendYield: number;
  sector: string;
  industry: string;
  description: string;
  exchange: string;
  currency: string;
  country: string;
}

export interface ETFData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  assets: number;
  expenseRatio: number;
  dividendYield: number;
  description: string;
  issuer: string;
  inception: string;
  holdings: Holding[];
  performance: PerformanceData;
}

export interface Holding {
  symbol: string;
  name: string;
  weight: number;
  shares: number;
  marketValue: number;
}

export interface PerformanceData {
  oneMonth: number;
  threeMonth: number;
  sixMonth: number;
  oneYear: number;
  threeYear: number;
  fiveYear: number;
  sinceInception: number;
}

export interface ChartData {
  date: string;
  price: number;
  volume: number;
}

export interface SearchResult {
  symbol: string;
  name: string;
  type: 'stock' | 'etf';
  exchange: string;
  country: string;
}

export interface MarketData {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: number;
  high: number;
  low: number;
  open: number;
  previousClose: number;
}