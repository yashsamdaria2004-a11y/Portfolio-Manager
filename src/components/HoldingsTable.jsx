import React, { useEffect, useState } from "react";
import {
  ArrowUp,
  ArrowDown,
  TrendingUp,
  TrendingDown,
  IndianRupee,
  BarChart3,
  Sparkles,
  Flame,
  Info,
  Package,
  ArrowUpDown,
  Plus,
  Wallet,
  PieChart,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const HoldingsTable = () => {
  const [holdings, setHoldings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState({ key: 'marketValue', direction: 'desc' });
      const navigate = useNavigate();

  // Asset type colors
  const assetColors = {
    Equity: "bg-blue-100 text-blue-800 border border-blue-200",
    Crypto: "bg-purple-100 text-purple-800 border border-purple-200",
    Bond: "bg-green-100 text-green-800 border border-green-200",
    Commodity: "bg-yellow-100 text-yellow-800 border border-yellow-200",
    Cash: "bg-gray-100 text-gray-800 border border-gray-200",
  };

  // Simulate fetching data from backend
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      // Replace this with real API call later
      await new Promise((res) => setTimeout(res, 800));

      setHoldings([
        {
          id: 1,
          symbol: "AAPL",
          name: "Apple Inc.",
          type: "Equity",
          qty: 50,
          buyPrice: 150,
          currentPrice: 175,
          sector: "Technology",
          performance: "bullish",
        },
        {
          id: 2,
          symbol: "REL",
          name: "Reliance Industries",
          type: "Equity",
          qty: 20,
          buyPrice: 2200,
          currentPrice: 2300,
          sector: "Conglomerate",
          performance: "neutral",
        },
        {
          id: 3,
          symbol: "BTC",
          name: "Bitcoin",
          type: "Crypto",
          qty: 0.5,
          buyPrice: 25000,
          currentPrice: 27000,
          sector: "Cryptocurrency",
          performance: "bullish",
        },
        {
          id: 4,
          symbol: "HDFC-BOND",
          name: "HDFC Corporate Bond 2028",
          type: "Bond",
          qty: 10,
          buyPrice: 1000,
          currentPrice: 1025,
          sector: "Fixed Income",
          performance: "neutral",
        },
        {
          id: 5,
          symbol: "GOLD",
          name: "Gold ETF",
          type: "Commodity",
          qty: 15,
          buyPrice: 4500,
          currentPrice: 4600,
          sector: "Commodities",
          performance: "bullish",
        },
        {
          id: 6,
          symbol: "TSLA",
          name: "Tesla Inc.",
          type: "Equity",
          qty: 5,
          buyPrice: 180,
          currentPrice: 165,
          sector: "Automotive",
          performance: "bearish",
        },
        {
          id: 7,
          symbol: "ETH",
          name: "Ethereum",
          type: "Crypto",
          qty: 2,
          buyPrice: 1800,
          currentPrice: 1900,
          sector: "Cryptocurrency",
          performance: "bullish",
        },
      ]);
      setLoading(false);
    };

    fetchData();
  }, []);

  // Helper for P/L
  const calcPL = (holding) => {
    return holding.qty * (holding.currentPrice - holding.buyPrice);
  };

  const calcPLPercent = (holding) => {
    return ((holding.currentPrice - holding.buyPrice) / holding.buyPrice) * 100;
  };

  const getMarketValue = (holding) => {
    return holding.qty * holding.currentPrice;
  };

  const getTotalInvestment = (holding) => {
    return holding.qty * holding.buyPrice;
  };

  // Calculate totals
  const totalMarketValue = holdings.reduce((sum, h) => sum + getMarketValue(h), 0);
  const totalInvestment = holdings.reduce((sum, h) => sum + getTotalInvestment(h), 0);
  const totalPL = totalMarketValue - totalInvestment;
  const totalPLPercent = totalInvestment > 0 ? (totalPL / totalInvestment) * 100 : 0;

  // Format currency
  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  // Sort function
  const sortedHoldings = React.useMemo(() => {
    let sortableItems = [...holdings];
    if (sortConfig.key) {
      sortableItems.sort((a, b) => {
        let aValue, bValue;

        switch (sortConfig.key) {
          case 'marketValue':
            aValue = getMarketValue(a);
            bValue = getMarketValue(b);
            break;
          case 'pl':
            aValue = calcPL(a);
            bValue = calcPL(b);
            break;
          case 'plPercent':
            aValue = calcPLPercent(a);
            bValue = calcPLPercent(b);
            break;
          default:
            aValue = a[sortConfig.key];
            bValue = b[sortConfig.key];
        }

        if (aValue < bValue) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (aValue > bValue) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }
    return sortableItems;
  }, [holdings, sortConfig]);

  const requestSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  // Loading skeleton
  if (loading) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <div className="animate-pulse">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-10 w-10 bg-gray-200 rounded-lg"></div>
            <div>
              <div className="h-6 bg-gray-200 rounded w-40 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-32"></div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-200 rounded-xl"></div>
            ))}
          </div>
          <div className="space-y-3">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-12 bg-gray-200 rounded w-full"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 rounded-lg">
              <BarChart3 className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">Investment Portfolio</h2>
              <p className="text-sm text-gray-500">Real-time holdings and performance</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-500">Total Value</p>
              <p className="text-2xl font-bold text-gray-900">{formatCurrency(totalMarketValue)}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-medium text-gray-500">Total P/L</p>
              <div className="flex items-center gap-1">
                {totalPL >= 0 ? (
                  <ArrowUp className="h-4 w-4 text-green-500" />
                ) : (
                  <ArrowDown className="h-4 w-4 text-red-500" />
                )}
                <span className={`text-lg font-bold ${totalPL >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {formatCurrency(totalPL)} ({totalPLPercent.toFixed(2)}%)
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-6 border-b border-gray-100 bg-gray-50">
        <div className="bg-white p-4 rounded-xl border border-gray-200 hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Holdings</p>
              <p className="text-2xl font-bold text-gray-900">{holdings.length}</p>
            </div>
            <div className="p-2 bg-blue-50 rounded-lg">
              <Package className="h-5 w-5 text-blue-600" />
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Avg. Return</p>
              <p className="text-2xl font-bold text-green-600">+12.4%</p>
            </div>
            <div className="p-2 bg-green-50 rounded-lg">
              <TrendingUp className="h-5 w-5 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Best Performer</p>
              <p className="text-lg font-bold text-gray-900">BTC</p>
            </div>
            <div className="p-2 bg-purple-50 rounded-lg">
              <Flame className="h-5 w-5 text-purple-600" />
            </div>
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 hover:shadow-sm transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Diversification</p>
              <p className="text-2xl font-bold text-gray-900">Good</p>
            </div>
            <div className="p-2 bg-yellow-50 rounded-lg">
              <PieChart className="h-5 w-5 text-yellow-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              {[
                { key: 'symbol', label: 'Symbol' },
                { key: 'name', label: 'Asset Name' },
                { key: 'type', label: 'Type' },
                { key: 'sector', label: 'Sector' },
                { key: 'qty', label: 'Quantity' },
                { key: 'currentPrice', label: 'Current Price' },
                { key: 'marketValue', label: 'Market Value' },
                { key: 'pl', label: 'P/L' },
                { key: 'plPercent', label: 'P/L %' },
              ].map((column) => (
                <th
                  key={column.key}
                  className="text-left px-6 py-4 text-xs font-semibold text-gray-600 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => requestSort(column.key)}
                >
                  <div className="flex items-center gap-1">
                    {column.label}
                    {sortConfig.key === column.key && (
                      <ArrowUpDown className="h-3 w-3" />
                    )}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {sortedHoldings.map((holding) => {
              const pl = calcPL(holding);
              const plPercent = calcPLPercent(holding);
              const marketValue = getMarketValue(holding);
              const performance = holding.performance;

              return (
                <tr 
                  key={holding.id} 
                  className="hover:bg-gray-50 transition-colors duration-150 group"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${assetColors[holding.type]} mr-3`}>
                        <span className="font-bold text-sm">{holding.symbol.substring(0, 3)}</span>
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{holding.symbol}</p>
                        <div className="flex items-center gap-1 mt-1">
                          {performance === 'bullish' && (
                            <ArrowUp className="h-3 w-3 text-green-500" />
                          )}
                          {performance === 'bearish' && (
                            <ArrowDown className="h-3 w-3 text-red-500" />
                          )}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-medium text-gray-900">{holding.name}</p>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium ${assetColors[holding.type]}`}>
                      {holding.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-600">{holding.sector}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <span className="font-medium text-gray-900">{holding.qty}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <IndianRupee className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="font-medium text-gray-900">{holding.currentPrice.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <IndianRupee className="h-4 w-4 text-gray-400 mr-1" />
                      <span className="font-bold text-gray-900">{formatCurrency(marketValue)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`flex items-center ${pl >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {pl >= 0 ? (
                        <ArrowUp className="h-4 w-4 mr-1" />
                      ) : (
                        <ArrowDown className="h-4 w-4 mr-1" />
                      )}
                      <span className="font-bold">{formatCurrency(pl)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className={`flex items-center justify-between ${plPercent >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      <div className="flex items-center">
                        {plPercent >= 0 ? (
                          <TrendingUp className="h-4 w-4 mr-1" />
                        ) : (
                          <TrendingDown className="h-4 w-4 mr-1" />
                        )}
                        <span className="font-bold">{plPercent.toFixed(2)}%</span>
                      </div>
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="text-xs px-2 py-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors">
                          Trade
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      <div className="bg-gray-50 border-t border-gray-100 p-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-gray-500 flex items-center gap-2">
            <Wallet className="h-4 w-4" />
            Showing {sortedHoldings.length} holdings • Updated just now
          </div>
          <div className="flex items-center gap-4">
            <div className="text-sm hidden md:block">
              <span className="text-gray-600">Total Investment: </span>
              <span className="font-bold">{formatCurrency(totalInvestment)}</span>
            </div>
            <button onClick={() => navigate("/add-asset")} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add New Holding
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HoldingsTable;