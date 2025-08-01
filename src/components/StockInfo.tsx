import React from 'react';
import { StockData } from '../types';
import { Building, Globe, DollarSign, TrendingUp } from 'lucide-react';

interface StockInfoProps {
  stock: StockData;
}

const StockInfo: React.FC<StockInfoProps> = ({ stock }) => {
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
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">Stock Information</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Company Details */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <Building className="w-5 h-5 text-blue-600" />
            <div>
              <div className="text-sm font-medium text-gray-600">Sector</div>
              <div className="text-gray-900">{stock.sector}</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-5 h-5 text-green-600" />
            <div>
              <div className="text-sm font-medium text-gray-600">Industry</div>
              <div className="text-gray-900">{stock.industry}</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Globe className="w-5 h-5 text-purple-600" />
            <div>
              <div className="text-sm font-medium text-gray-600">Exchange</div>
              <div className="text-gray-900">{stock.exchange}</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <DollarSign className="w-5 h-5 text-orange-600" />
            <div>
              <div className="text-sm font-medium text-gray-600">Currency</div>
              <div className="text-gray-900">{stock.currency}</div>
            </div>
          </div>
        </div>

        {/* Financial Metrics */}
        <div className="space-y-4">
          <div>
            <div className="text-sm font-medium text-gray-600">Market Cap</div>
            <div className="text-lg font-semibold text-gray-900">
              {formatCurrency(stock.marketCap, stock.currency)}
            </div>
          </div>
          
          <div>
            <div className="text-sm font-medium text-gray-600">Volume</div>
            <div className="text-lg font-semibold text-gray-900">
              {formatNumber(stock.volume)}
            </div>
          </div>
          
          <div>
            <div className="text-sm font-medium text-gray-600">P/E Ratio</div>
            <div className="text-lg font-semibold text-gray-900">
              {stock.peRatio.toFixed(2)}
            </div>
          </div>
          
          <div>
            <div className="text-sm font-medium text-gray-600">Dividend Yield</div>
            <div className="text-lg font-semibold text-gray-900">
              {stock.dividendYield.toFixed(2)}%
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StockInfo;