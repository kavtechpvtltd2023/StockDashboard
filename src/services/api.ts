import { StockData, ETFData, ChartData, SearchResult, MarketData } from '../types';

// Mock data for demonstration - in a real app, you'd use actual financial APIs
// like Alpha Vantage, Yahoo Finance, or IEX Cloud

const mockStocks: Record<string, StockData> = {
  'AAPL': {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 175.43,
    change: 2.15,
    changePercent: 1.24,
    marketCap: 2750000000000,
    volume: 45678900,
    peRatio: 28.5,
    dividendYield: 0.5,
    sector: 'Technology',
    industry: 'Consumer Electronics',
    description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.',
    exchange: 'NASDAQ',
    currency: 'USD',
    country: 'US'
  },
  'MSFT': {
    symbol: 'MSFT',
    name: 'Microsoft Corporation',
    price: 338.11,
    change: -1.23,
    changePercent: -0.36,
    marketCap: 2510000000000,
    volume: 23456700,
    peRatio: 32.1,
    dividendYield: 0.8,
    sector: 'Technology',
    industry: 'Software',
    description: 'Microsoft Corporation develops, licenses, and supports software, services, devices, and solutions worldwide.',
    exchange: 'NASDAQ',
    currency: 'USD',
    country: 'US'
  },
  'BHP': {
    symbol: 'BHP',
    name: 'BHP Group Limited',
    price: 45.67,
    change: 0.89,
    changePercent: 1.99,
    marketCap: 231000000000,
    volume: 12345600,
    peRatio: 12.3,
    dividendYield: 4.2,
    sector: 'Basic Materials',
    industry: 'Metals & Mining',
    description: 'BHP Group Limited operates as a resources company in Australia, Europe, China, Japan, India, South Korea, the rest of Asia, North America, South America, and internationally.',
    exchange: 'ASX',
    currency: 'AUD',
    country: 'AUS'
  }
};

const mockETFs: Record<string, ETFData> = {
  'SPY': {
    symbol: 'SPY',
    name: 'SPDR S&P 500 ETF Trust',
    price: 415.67,
    change: 1.23,
    changePercent: 0.30,
    assets: 375000000000,
    expenseRatio: 0.0945,
    dividendYield: 1.4,
    description: 'The SPDR S&P 500 ETF Trust tracks the S&P 500 Index, which comprises 500 large-cap U.S. stocks.',
    issuer: 'State Street Global Advisors',
    inception: '1993-01-29',
    holdings: [
      { symbol: 'AAPL', name: 'Apple Inc.', weight: 7.2, shares: 1234567, marketValue: 123456789 },
      { symbol: 'MSFT', name: 'Microsoft Corporation', weight: 6.8, shares: 987654, marketValue: 98765432 },
      { symbol: 'AMZN', name: 'Amazon.com Inc.', weight: 3.1, shares: 456789, marketValue: 45678901 }
    ],
    performance: {
      oneMonth: 2.1,
      threeMonth: 5.3,
      sixMonth: 8.7,
      oneYear: 12.4,
      threeYear: 45.2,
      fiveYear: 78.9,
      sinceInception: 1250.3
    }
  },
  'VAS': {
    symbol: 'VAS',
    name: 'Vanguard Australian Shares Index ETF',
    price: 89.45,
    change: 0.67,
    changePercent: 0.75,
    assets: 12500000000,
    expenseRatio: 0.10,
    dividendYield: 3.8,
    description: 'The Vanguard Australian Shares Index ETF tracks the S&P/ASX 300 Index, providing exposure to Australia\'s largest 300 companies.',
    issuer: 'Vanguard',
    inception: '2009-05-04',
    holdings: [
      { symbol: 'CBA', name: 'Commonwealth Bank of Australia', weight: 8.5, shares: 234567, marketValue: 23456789 },
      { symbol: 'BHP', name: 'BHP Group Limited', weight: 7.2, shares: 123456, marketValue: 12345678 },
      { symbol: 'CSL', name: 'CSL Limited', weight: 6.1, shares: 98765, marketValue: 9876543 }
    ],
    performance: {
      oneMonth: 1.8,
      threeMonth: 4.2,
      sixMonth: 6.9,
      oneYear: 9.1,
      threeYear: 32.4,
      fiveYear: 58.7,
      sinceInception: 245.6
    }
  }
};

// Generate mock chart data
const generateChartData = (symbol: string, days: number = 30): ChartData[] => {
  const data: ChartData[] = [];
  const basePrice = mockStocks[symbol]?.price || mockETFs[symbol]?.price || 100;
  
  for (let i = days; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    
    const randomChange = (Math.random() - 0.5) * 0.02; // ±1% daily change
    const price = basePrice * (1 + randomChange);
    const volume = Math.floor(Math.random() * 10000000) + 1000000;
    
    data.push({
      date: date.toISOString().split('T')[0],
      price: parseFloat(price.toFixed(2)),
      volume
    });
  }
  
  return data;
};

export const api = {
  // Search for stocks and ETFs
  search: async (query: string): Promise<SearchResult[]> => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));
    
    const results: SearchResult[] = [];
    const queryLower = query.toLowerCase();
    
    // Search in stocks
    Object.values(mockStocks).forEach(stock => {
      if (stock.symbol.toLowerCase().includes(queryLower) || 
          stock.name.toLowerCase().includes(queryLower)) {
        results.push({
          symbol: stock.symbol,
          name: stock.name,
          type: 'stock',
          exchange: stock.exchange,
          country: stock.country
        });
      }
    });
    
    // Search in ETFs
    Object.values(mockETFs).forEach(etf => {
      if (etf.symbol.toLowerCase().includes(queryLower) || 
          etf.name.toLowerCase().includes(queryLower)) {
        results.push({
          symbol: etf.symbol,
          name: etf.name,
          type: 'etf',
          exchange: 'NYSE',
          country: 'US'
        });
      }
    });
    
    return results.slice(0, 10); // Limit results
  },

  // Get stock data
  getStockData: async (symbol: string): Promise<StockData | null> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockStocks[symbol.toUpperCase()] || null;
  },

  // Get ETF data
  getETFData: async (symbol: string): Promise<ETFData | null> => {
    await new Promise(resolve => setTimeout(resolve, 200));
    return mockETFs[symbol.toUpperCase()] || null;
  },

  // Get chart data
  getChartData: async (symbol: string, period: string = '1M'): Promise<ChartData[]> => {
    await new Promise(resolve => setTimeout(resolve, 150));
    
    let days = 30;
    switch (period) {
      case '1W': days = 7; break;
      case '1M': days = 30; break;
      case '3M': days = 90; break;
      case '6M': days = 180; break;
      case '1Y': days = 365; break;
      case '5Y': days = 1825; break;
    }
    
    return generateChartData(symbol, days);
  },

  // Get market data for multiple symbols
  getMarketData: async (symbols: string[]): Promise<MarketData[]> => {
    await new Promise(resolve => setTimeout(resolve, 100));
    
    return symbols.map(symbol => {
      const stock = mockStocks[symbol];
      const etf = mockETFs[symbol];
      const data = stock || etf;
      
      if (!data) return null;
      
      return {
        symbol: data.symbol,
        price: data.price,
        change: data.change,
        changePercent: data.changePercent,
        volume: data.volume || 0,
        marketCap: data.marketCap || 0,
        high: data.price * 1.02,
        low: data.price * 0.98,
        open: data.price - data.change,
        previousClose: data.price - data.change
      };
    }).filter(Boolean) as MarketData[];
  }
};