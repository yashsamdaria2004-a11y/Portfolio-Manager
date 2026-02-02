import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const COLORS = {
  Equity: "#2563eb",
  Bonds: "#16a34a",
  Commodity: "#ca8a04",
  Crypto: "#9333ea",
  Cash: "#6b7280",
};

const AssetAllocationCard = ({ allocation, riskscore }) => {
  const data = [
    { name: "Equity", value: allocation.equity, color: COLORS.Equity },
    { name: "Bonds", value: allocation.bonds, color: COLORS.Bonds },
    { name: "Commodity", value: allocation.commodity, color: COLORS.Commodity },
    { name: "Crypto", value: allocation.crypto, color: COLORS.Crypto },
    { name: "Cash", value: allocation.cash, color: COLORS.Cash },
  ];

  const total = data.reduce((sum, d) => sum + d.value, 0);

  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="bg-gray-50 rounded-xl shadow-sm p-6 mx-4 my-6 border border-gray-100">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-xl font-semibold text-gray-800">
          Asset Allocation
        </h2>
        <div className="text-right">
          <p className="text-2xl font-bold text-gray-900">
            {formatCurrency(total)}
          </p>
          <p className="text-sm text-gray-500">Total Portfolio Value</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row items-start gap-8">
        {/* Chart Container - Bigger and aligned to top */}
        <div className="w-full lg:w-2/5">
          <div className="flex justify-center">
            <div className="w-full max-w-md h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    dataKey="value"
                    nameKey="name"
                    innerRadius="50%"
                    outerRadius="90%"
                    paddingAngle={0}
                    label={({ value, name }) =>
                      total > 0
                        ? `${name}: ${((value / total) * 100).toFixed(0)}%`
                        : ""
                    }
                    labelLine={false}
                    strokeWidth={2}
                    labelStyle={{
                      fontSize: '12px',
                      fontWeight: '500',
                      fill: '#374151',
                    }}
                  >
                    {data.map((entry) => (
                      <Cell
                        key={entry.name}
                        fill={entry.color}
                        stroke="#ffffff"
                        strokeWidth={2}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => [
                      `${formatCurrency(value)} (${((value / total) * 100).toFixed(1)}%)`,
                      'Value'
                    ]}
                    labelFormatter={(name) => `${name}`}
                    contentStyle={{
                      borderRadius: '8px',
                      border: '1px solid #e5e7eb',
                      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          {/* Chart Summary */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3">
            {data.map((item) => {
              const percentage = total > 0 ? (item.value / total) * 100 : 0;
              if (percentage < 5) return null; // Skip very small allocations
              
              return (
                <div key={item.name} className="bg-white p-3 rounded-lg border border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div 
                        className="w-3 h-3 rounded-full mr-2"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="text-xs font-medium text-gray-700">
                        {item.name}
                      </span>
                    </div>
                    <span className="text-sm font-bold text-gray-900">
                      {percentage.toFixed(1)}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Allocation Table - Adjusted to take remaining space */}
        <div className="w-full lg:w-3/5">
          <div className="overflow-hidden rounded-lg border border-gray-200">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-100">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Asset Class
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Allocation
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Value
                  </th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    %
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {data.map((item) => {
                  const percentage = total > 0 ? (item.value / total) * 100 : 0;
                  return (
                    <tr key={item.name} className="hover:bg-gray-50 transition-colors duration-150">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div 
                            className="w-3 h-3 rounded-full mr-3"
                            style={{ backgroundColor: item.color }}
                          />
                          <span className="text-sm font-medium text-gray-900">
                            {item.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div 
                            className="h-2.5 rounded-full transition-all duration-300"
                            style={{ 
                              width: `${percentage}%`,
                              backgroundColor: item.color
                            }}
                          />
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {formatCurrency(item.value)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800 border border-gray-300">
                          {percentage.toFixed(1)}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
                
                {/* Total Row */}
                <tr className="bg-gray-50 border-t-2 border-gray-300">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                    Total
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-full  rounded-full h-2.5">
                      <div className="h-2.5 rounded-fullw-full" />
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-gray-900">
                    {formatCurrency(total)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gray-800 text-white">
                      100.0%
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          
         <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <p className="text-xs text-gray-500 mb-1">Highest Allocation</p>
              <p className="font-semibold text-gray-900">
                {data.reduce((max, item) => item.value > max.value ? item : max, data[0]).name}
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200">
              <p className="text-xs text-gray-500 mb-1">Diversification</p>
              <p className="font-semibold text-gray-900">
                {data.filter(item => item.value > 0).length} Asset Classes
              </p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-gray-200 md:col-span-1">
              <p className="text-xs text-gray-500 mb-1">Risk Score</p>
              <p className="font-semibold text-gray-900">Balanced</p>
            </div>
          </div>
      
        </div>
      </div>
    </div>
  );
};

export default AssetAllocationCard;