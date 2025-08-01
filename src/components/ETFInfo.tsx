import React from 'react';
import { ETFData } from '../types';
import { Building, Calendar, DollarSign, BarChart3 } from 'lucide-react';

interface ETFInfoProps {
  etf: ETFData;
}

const ETFInfo: React.FC<ETFInfoProps> = ({ etf }) => {
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  };



  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
      <h3 className="text-xl font-semibold text-gray-900 mb-4">ETF Information</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ETF Details */}
        <div className="space-y-4">
          <div className="flex items-center space-x-3">
            <Building className="w-5 h-5 text-blue-600" />
            <div>
              <div className="text-sm font-medium text-gray-600">Issuer</div>
              <div className="text-gray-900">{etf.issuer}</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <Calendar className="w-5 h-5 text-green-600" />
            <div>
              <div className="text-sm font-medium text-gray-600">Inception Date</div>
              <div className="text-gray-900">
                {new Date(etf.inception).toLocaleDateString()}
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <BarChart3 className="w-5 h-5 text-purple-600" />
            <div>
              <div className="text-sm font-medium text-gray-600">Number of Holdings</div>
              <div className="text-gray-900">{etf.holdings.length}</div>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <DollarSign className="w-5 h-5 text-orange-600" />
            <div>
              <div className="text-sm font-medium text-gray-600">Asset Class</div>
              <div className="text-gray-900">Equity</div>
            </div>
          </div>
        </div>

        {/* Financial Metrics */}
        <div className="space-y-4">
          <div>
            <div className="text-sm font-medium text-gray-600">Assets Under Management</div>
            <div className="text-lg font-semibold text-gray-900">
              {formatCurrency(etf.assets)}
            </div>
          </div>
          
          <div>
            <div className="text-sm font-medium text-gray-600">Expense Ratio</div>
            <div className="text-lg font-semibold text-gray-900">
              {(etf.expenseRatio * 100).toFixed(2)}%
            </div>
          </div>
          
          <div>
            <div className="text-sm font-medium text-gray-600">Dividend Yield</div>
            <div className="text-lg font-semibold text-gray-900">
              {etf.dividendYield.toFixed(2)}%
            </div>
          </div>
          
          <div>
            <div className="text-sm font-medium text-gray-600">Current Price</div>
            <div className="text-lg font-semibold text-gray-900">
              {formatCurrency(etf.price)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ETFInfo;