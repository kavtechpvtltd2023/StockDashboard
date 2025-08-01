import React from 'react';
import { TrendingUp, BarChart3 } from 'lucide-react';

interface SearchResult {
  symbol: string;
  name: string;
  type: 'stock' | 'etf';
  exchange: string;
  country: string;
}

interface SearchResultsProps {
  results: SearchResult[];
  onSelect: (symbol: string) => void;
}

const SearchResults: React.FC<SearchResultsProps> = ({ results, onSelect }) => {
  return (
    <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 z-50 max-h-96 overflow-y-auto">
      {results.map((result, index) => (
        <button
          key={index}
          onClick={() => onSelect(result.symbol)}
          className="w-full flex items-center justify-between p-4 hover:bg-gray-50 border-b border-gray-100 last:border-b-0 transition-colors"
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
            <div className="text-left">
              <div className="font-medium text-gray-900">{result.symbol}</div>
              <div className="text-sm text-gray-500">{result.name}</div>
            </div>
          </div>
          <div className="text-sm text-gray-500">
            {result.exchange} • {result.country}
          </div>
        </button>
      ))}
    </div>
  );
};

export default SearchResults;