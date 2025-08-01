import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { TrendingUp, BarChart3, Search, ArrowRight, TrendingDown } from 'lucide-react';
import { api } from '../services/api';
import { MarketData } from '../types';

const Home: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);

  const [marketData, setMarketData] = useState<MarketData[]>([]);

  useEffect(() => {
    // Load market data for popular stocks
    const loadMarketData = async () => {
      const data = await api.getMarketData(['AAPL', 'MSFT', 'BHP', 'SPY', 'VAS']);
      setMarketData(data);
    };
    loadMarketData();
  }, []);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }

    try {
      const results = await api.search(query);
      setSearchResults(results);
    } catch (error) {
      console.error('Search error:', error);
    }
  };

  const formatCurrency = (value: number, currency: string = 'USD') => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };

  const formatNumber = (value: number) => {
    if (value >= 1e9) return `${(value / 1e9).toFixed(1)}B`;
    if (value >= 1e6) return `${(value / 1e6).toFixed(1)}M`;
    if (value >= 1e3) return `${(value / 1e3).toFixed(1)}K`;
    return value.toString();
  };

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 text-white">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">
            Your Complete Financial Dashboard
          </h1>
          <p className="text-xl mb-8 text-blue-100">
            Get comprehensive stock and ETF information, charts, and market data for US and Australian markets.
          </p>
          
          {/* Search Bar */}
          <div className="relative max-w-2xl">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search for stocks or ETFs (e.g., AAPL, SPY, BHP, VAS)..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            
            {/* Search Results */}
            {searchResults.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-h-96 overflow-y-auto">
                {searchResults.map((result, index) => (
                  <Link
                    key={index}
                    to={result.type === 'stock' ? '/stocks' : '/etfs'}
                    state={{ symbol: result.symbol }}
                    className="flex items-center justify-between p-4 hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        result.type === 'stock' ? 'bg-blue-100' : 'bg-green-100'
                      }`}>
                        {result.type === 'stock' ? (
                          <TrendingUp className="w-4 h-4 text-blue-600" />
                        ) : (
                          <BarChart3 className="w-4 h-4 text-green-600" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">{result.symbol}</div>
                        <div className="text-sm text-gray-500">{result.name}</div>
                      </div>
                    </div>
                    <div className="text-sm text-gray-500">
                      {result.exchange} • {result.country}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Access Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        <Link
          to="/stocks"
          className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Stock Dashboard</h2>
              <p className="text-gray-600 mb-4">
                Search and analyze individual stocks with detailed charts, financial metrics, and market data.
              </p>
              <div className="flex items-center text-blue-600 font-medium">
                Explore Stocks
                <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </div>
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <TrendingUp className="w-8 h-8 text-blue-600" />
            </div>
          </div>
        </Link>

        <Link
          to="/etfs"
          className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow border border-gray-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">ETF Dashboard</h2>
              <p className="text-gray-600 mb-4">
                Discover ETFs with holdings analysis, performance metrics, and portfolio breakdowns.
              </p>
              <div className="flex items-center text-green-600 font-medium">
                Explore ETFs
                <ArrowRight className="w-4 h-4 ml-2" />
              </div>
            </div>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <BarChart3 className="w-8 h-8 text-green-600" />
            </div>
          </div>
        </Link>
      </div>

      {/* Market Overview */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Market Overview</h2>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {marketData.map((item) => (
              <div key={item.symbol} className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="font-semibold text-gray-900">{item.symbol}</div>
                  <div className={`flex items-center text-sm ${
                    item.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {item.changePercent >= 0 ? (
                      <TrendingUp className="w-4 h-4 mr-1" />
                    ) : (
                      <TrendingDown className="w-4 h-4 mr-1" />
                    )}
                    {Math.abs(item.changePercent).toFixed(2)}%
                  </div>
                </div>
                <div className="text-2xl font-bold text-gray-900 mb-1">
                  {formatCurrency(item.price)}
                </div>
                <div className="text-sm text-gray-500">
                  Vol: {formatNumber(item.volume)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Real-time Data</h3>
          <p className="text-gray-600">
            Get up-to-date stock prices, charts, and market information for both US and Australian markets.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
            <BarChart3 className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">ETF Analysis</h3>
          <p className="text-gray-600">
            Detailed ETF holdings, performance metrics, and expense ratio information.
          </p>
        </div>

        <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
          <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
            <Search className="w-6 h-6 text-purple-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Smart Search</h3>
          <p className="text-gray-600">
            Search by ticker symbol or company name to quickly find stocks and ETFs.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;