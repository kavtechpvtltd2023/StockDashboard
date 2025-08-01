import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Holding } from '../types';

interface HoldingsChartProps {
  holdings: Holding[];
}

const HoldingsChart: React.FC<HoldingsChartProps> = ({ holdings }) => {
  // Take top 10 holdings and group the rest as "Others"
  const topHoldings = holdings.slice(0, 10);
  const otherWeight = holdings.slice(10).reduce((sum, holding) => sum + holding.weight, 0);
  
  const chartData = [
    ...topHoldings.map(holding => ({
      name: holding.symbol,
      value: holding.weight,
      fullName: holding.name
    })),
    ...(otherWeight > 0 ? [{
      name: 'Others',
      value: otherWeight,
      fullName: 'Other Holdings'
    }] : [])
  ];

  // Generate colors for the chart
  const colors = [
    '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6',
    '#06b6d4', '#84cc16', '#f97316', '#ec4899', '#6366f1',
    '#64748b'
  ];

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="text-gray-900 font-semibold">{payload[0].payload.fullName}</p>
          <p className="text-gray-600 text-sm">
            Weight: {payload[0].value.toFixed(2)}%
          </p>
        </div>
      );
    }
    return null;
  };

  const CustomLegend = ({ payload }: any) => {
    return (
      <div className="flex flex-wrap gap-2 mt-4">
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center space-x-2">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: entry.color }}
            />
            <span className="text-sm text-gray-600">
              {entry.value} ({chartData.find(d => d.name === entry.value)?.value.toFixed(1)}%)
            </span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={2}
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend content={<CustomLegend />} />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};

export default HoldingsChart;