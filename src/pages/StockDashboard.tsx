import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, TrendingUp, TrendingDown, Calendar, DollarSign, BarChart3 } from 'lucide-react';
import { api } from '../services/api';
import { StockData, ChartData } from '../types';
import StockChart from '../components/StockChart';
import StockInfo from '../components/StockInfo';
import SearchResults from '../components/SearchResults';

const StockDashboard: React.FC = () => {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [selectedStock, setSelectedStock] = useState<StockData | null>(null);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [chartPeriod, setChartPeriod] = useState('1M');
  const [isLoading, setIsLoading] = useState(false);


  // Check if symbol was passed from navigation
  useEffect(() => {
    const state = location.state as { symbol?: string };
    if (state?.symbol) {
      handleStockSelect(state.symbol);
    }
  }, [location.state]);

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.length < 2) {
      setSearchResults([]);
      return;
    }

    try {
      const results = await api.search(query);
      const stockResults = results.filter(result => result.type === 'stock');
      setSearchResults(stockResults);
    } catch (error) {
      console.error('Search error:', error);
    }
  };

  const handleStockSelect = async (symbol: string) => {
    setIsLoading(true);
    try {
      const stockData = await api.getStockData(symbol);
      if (stockData) {
        setSelectedStock(stockData);
        setSearchQuery('');
        setSearchResults([]);
        
        // Load chart data
        const chartData = await api.getChartData(symbol, chartPeriod);
        setChartData(chartData);
      }
    } catch (error) {
      console.error('Error loading stock data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChartPeriodChange = async (period: string) => {
    if (!selectedStock) return;
    
    setChartPeriod(period);
    try {
      const chartData = await api.getChartData(selectedStock.symbol, period);
      setChartData(chartData);
    } catch (error) {
      console.error('Error loading chart data:', error);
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
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Stock Dashboard</h1>
        <p className="text-gray-600 mb-6">
          Search for stocks by ticker symbol or company name. Get detailed charts, financial metrics, and market data.
        </p>
        
        {/* Search Bar */}
        <div className="relative max-w-2xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for stocks (e.g., AAPL, MSFT, BHP)..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-300 focus:border-blue-300"
            />
          </div>
          
          {/* Search Results */}
          {searchResults.length > 0 && (
            <SearchResults 
              results={searchResults}
              onSelect={(symbol) => handleStockSelect(symbol)}
            />
          )}
        </div>
      </div>

      {isLoading && (
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Loading stock data...</span>
          </div>
        </div>
      )}

      {selectedStock && !isLoading && (
        <div className="space-y-6">
          {/* Stock Header */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedStock.symbol}</h2>
                <p className="text-gray-600">{selectedStock.name}</p>
                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                  <span>{selectedStock.exchange}</span>
                  <span>•</span>
                  <span>{selectedStock.sector}</span>
                  <span>•</span>
                  <span>{selectedStock.country}</span>
                </div>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <div className="text-3xl font-bold text-gray-900">
                  {formatCurrency(selectedStock.price, selectedStock.currency)}
                </div>
                <div className={`flex items-center text-lg font-medium ${
                  selectedStock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {selectedStock.changePercent >= 0 ? (
                    <TrendingUp className="w-5 h-5 mr-1" />
                  ) : (
                    <TrendingDown className="w-5 h-5 mr-1" />
                  )}
                  {formatCurrency(Math.abs(selectedStock.change), selectedStock.currency)} 
                  ({selectedStock.changePercent >= 0 ? '+' : ''}{selectedStock.changePercent.toFixed(2)}%)
                </div>
              </div>
            </div>
          </div>

          {/* Chart Section */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-semibold text-gray-900">Price Chart</h3>
              <div className="flex space-x-2">
                {['1W', '1M', '3M', '6M', '1Y', '5Y'].map((period) => (
                  <button
                    key={period}
                    onClick={() => handleChartPeriodChange(period)}
                    className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                      chartPeriod === period
                        ? 'bg-blue-100 text-blue-700'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    {period}
                  </button>
                ))}
              </div>
            </div>
            
            {chartData.length > 0 && (
              <StockChart data={chartData} />
            )}
          </div>

          {/* Stock Information */}
          <StockInfo stock={selectedStock} />

          {/* Key Metrics */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Metrics</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <DollarSign className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-sm font-medium text-gray-600">Market Cap</span>
                </div>
                <div className="text-xl font-bold text-gray-900">
                  {formatCurrency(selectedStock.marketCap, selectedStock.currency)}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <BarChart3 className="w-5 h-5 text-green-600 mr-2" />
                  <span className="text-sm font-medium text-gray-600">Volume</span>
                </div>
                <div className="text-xl font-bold text-gray-900">
                  {formatNumber(selectedStock.volume)}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <TrendingUp className="w-5 h-5 text-purple-600 mr-2" />
                  <span className="text-sm font-medium text-gray-600">P/E Ratio</span>
                </div>
                <div className="text-xl font-bold text-gray-900">
                  {selectedStock.peRatio.toFixed(2)}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Calendar className="w-5 h-5 text-orange-600 mr-2" />
                  <span className="text-sm font-medium text-gray-600">Dividend Yield</span>
                </div>
                <div className="text-xl font-bold text-gray-900">
                  {selectedStock.dividendYield.toFixed(2)}%
                </div>
              </div>
            </div>
          </div>

          {/* Company Description */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">About {selectedStock.name}</h3>
            <p className="text-gray-600 leading-relaxed">
              {selectedStock.description}
            </p>
          </div>
        </div>
      )}

      {!selectedStock && !isLoading && (
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center">
          <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Search for a Stock</h3>
          <p className="text-gray-600">
            Enter a ticker symbol or company name above to get started.
          </p>
        </div>
      )}
    </div>
  );
};

export default StockDashboard;