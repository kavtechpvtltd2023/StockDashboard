import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Search, TrendingUp, TrendingDown, PieChart, BarChart3, Calendar, DollarSign } from 'lucide-react';
import { api } from '../services/api';
import { ETFData, ChartData } from '../types';
import StockChart from '../components/StockChart';
import ETFInfo from '../components/ETFInfo';
import SearchResults from '../components/SearchResults';
import HoldingsChart from '../components/HoldingsChart';

const ETFDashboard: React.FC = () => {
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [selectedETF, setSelectedETF] = useState<ETFData | null>(null);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [chartPeriod, setChartPeriod] = useState('1M');
  const [isLoading, setIsLoading] = useState(false);


  // Check if symbol was passed from navigation
  useEffect(() => {
    const state = location.state as { symbol?: string };
    if (state?.symbol) {
      handleETFSelect(state.symbol);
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
      const etfResults = results.filter(result => result.type === 'etf');
      setSearchResults(etfResults);
    } catch (error) {
      console.error('Search error:', error);
    }
  };

  const handleETFSelect = async (symbol: string) => {
    setIsLoading(true);
    try {
      const etfData = await api.getETFData(symbol);
      if (etfData) {
        setSelectedETF(etfData);
        setSearchQuery('');
        setSearchResults([]);
        
        // Load chart data
        const chartData = await api.getChartData(symbol, chartPeriod);
        setChartData(chartData);
      }
    } catch (error) {
      console.error('Error loading ETF data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChartPeriodChange = async (period: string) => {
    if (!selectedETF) return;
    
    setChartPeriod(period);
    try {
      const chartData = await api.getChartData(selectedETF.symbol, period);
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
        <h1 className="text-3xl font-bold text-gray-900 mb-4">ETF Dashboard</h1>
        <p className="text-gray-600 mb-6">
          Search for ETFs by ticker symbol or name. Get detailed holdings, performance metrics, and expense information.
        </p>
        
        {/* Search Bar */}
        <div className="relative max-w-2xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search for ETFs (e.g., SPY, VAS, QQQ)..."
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-300 focus:border-green-300"
            />
          </div>
          
          {/* Search Results */}
          {searchResults.length > 0 && (
            <SearchResults 
              results={searchResults}
              onSelect={(symbol) => handleETFSelect(symbol)}
            />
          )}
        </div>
      </div>

      {isLoading && (
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8">
          <div className="flex items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
            <span className="ml-3 text-gray-600">Loading ETF data...</span>
          </div>
        </div>
      )}

      {selectedETF && !isLoading && (
        <div className="space-y-6">
          {/* ETF Header */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">{selectedETF.symbol}</h2>
                <p className="text-gray-600">{selectedETF.name}</p>
                <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                  <span>{selectedETF.issuer}</span>
                  <span>•</span>
                  <span>Inception: {new Date(selectedETF.inception).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="mt-4 md:mt-0 text-right">
                <div className="text-3xl font-bold text-gray-900">
                  {formatCurrency(selectedETF.price)}
                </div>
                <div className={`flex items-center text-lg font-medium ${
                  selectedETF.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {selectedETF.changePercent >= 0 ? (
                    <TrendingUp className="w-5 h-5 mr-1" />
                  ) : (
                    <TrendingDown className="w-5 h-5 mr-1" />
                  )}
                  {formatCurrency(Math.abs(selectedETF.change))} 
                  ({selectedETF.changePercent >= 0 ? '+' : ''}{selectedETF.changePercent.toFixed(2)}%)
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
                        ? 'bg-green-100 text-green-700'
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

          {/* ETF Information */}
          <ETFInfo etf={selectedETF} />

          {/* Holdings Analysis */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Holdings Analysis</h3>
            <div className="grid lg:grid-cols-2 gap-6">
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Top Holdings</h4>
                <div className="space-y-3">
                  {selectedETF.holdings.slice(0, 10).map((holding, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                      <div>
                        <div className="font-medium text-gray-900">{holding.symbol}</div>
                        <div className="text-sm text-gray-600">{holding.name}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-medium text-gray-900">{holding.weight.toFixed(2)}%</div>
                        <div className="text-sm text-gray-600">
                          {formatCurrency(holding.marketValue)}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="text-lg font-medium text-gray-900 mb-4">Holdings Distribution</h4>
                <HoldingsChart holdings={selectedETF.holdings} />
              </div>
            </div>
          </div>

          {/* Performance Metrics */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Performance Metrics</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Calendar className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-sm font-medium text-gray-600">1 Month</span>
                </div>
                <div className={`text-xl font-bold ${
                  selectedETF.performance.oneMonth >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {selectedETF.performance.oneMonth >= 0 ? '+' : ''}{selectedETF.performance.oneMonth.toFixed(2)}%
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <BarChart3 className="w-5 h-5 text-green-600 mr-2" />
                  <span className="text-sm font-medium text-gray-600">3 Month</span>
                </div>
                <div className={`text-xl font-bold ${
                  selectedETF.performance.threeMonth >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {selectedETF.performance.threeMonth >= 0 ? '+' : ''}{selectedETF.performance.threeMonth.toFixed(2)}%
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <TrendingUp className="w-5 h-5 text-purple-600 mr-2" />
                  <span className="text-sm font-medium text-gray-600">1 Year</span>
                </div>
                <div className={`text-xl font-bold ${
                  selectedETF.performance.oneYear >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {selectedETF.performance.oneYear >= 0 ? '+' : ''}{selectedETF.performance.oneYear.toFixed(2)}%
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <PieChart className="w-5 h-5 text-orange-600 mr-2" />
                  <span className="text-sm font-medium text-gray-600">5 Year</span>
                </div>
                <div className={`text-xl font-bold ${
                  selectedETF.performance.fiveYear >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {selectedETF.performance.fiveYear >= 0 ? '+' : ''}{selectedETF.performance.fiveYear.toFixed(2)}%
                </div>
              </div>
            </div>
          </div>

          {/* Key Metrics */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Key Metrics</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <DollarSign className="w-5 h-5 text-blue-600 mr-2" />
                  <span className="text-sm font-medium text-gray-600">Assets Under Management</span>
                </div>
                <div className="text-xl font-bold text-gray-900">
                  {formatCurrency(selectedETF.assets)}
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <BarChart3 className="w-5 h-5 text-green-600 mr-2" />
                  <span className="text-sm font-medium text-gray-600">Expense Ratio</span>
                </div>
                <div className="text-xl font-bold text-gray-900">
                  {(selectedETF.expenseRatio * 100).toFixed(2)}%
                </div>
              </div>

              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center mb-2">
                  <Calendar className="w-5 h-5 text-orange-600 mr-2" />
                  <span className="text-sm font-medium text-gray-600">Dividend Yield</span>
                </div>
                <div className="text-xl font-bold text-gray-900">
                  {selectedETF.dividendYield.toFixed(2)}%
                </div>
              </div>
            </div>
          </div>

          {/* ETF Description */}
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">About {selectedETF.name}</h3>
            <p className="text-gray-600 leading-relaxed">
              {selectedETF.description}
            </p>
          </div>
        </div>
      )}

      {!selectedETF && !isLoading && (
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 text-center">
          <Search className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Search for an ETF</h3>
          <p className="text-gray-600">
            Enter a ticker symbol or ETF name above to get started.
          </p>
        </div>
      )}
    </div>
  );
};

export default ETFDashboard;