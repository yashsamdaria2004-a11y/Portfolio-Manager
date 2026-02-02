import React from "react";
import {
  Plus,
  Minus,
  TrendingUp,
  TrendingDown,
  Wallet,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

const PortfolioHeader = ({
  portfolioValue,
  totalReturn,
  onAddAsset,
  onRemoveAsset,
}) => {
  const isProfit = totalReturn >= 0;
      const navigate = useNavigate();

  return (
    <header className="w-full h-20 px-8 flex items-center justify-between bg-white border-b border-gray-200">
      {/* LEFT — Brand */}
      <div className="flex items-center gap-3">
        <Wallet className="w-8 h-8 text-black stroke-[2.5]" />
        <span className="text-2xl font-bold tracking-tight">
          Portfolio Manager
        </span>
      </div>

      {/* RIGHT — Stats + Actions */}
      <div className="flex items-center gap-8">
        {/* Portfolio Value */}
        <div className="flex items-center gap-3">
          <Wallet className="w-5 h-5 text-gray-700 stroke-[2.5]" />
          <div className="leading-tight">
            <div className="text-xs uppercase text-gray-500 font-medium">
              Total Value
            </div>
            <div className="text-lg font-bold text-gray-900">
              ₹{Number(portfolioValue || 0).toLocaleString()}
            </div>
          </div>
        </div>

        {/* Profit / Loss */}
        <div className="flex items-center gap-3">
          {isProfit ? (
            <TrendingUp className="w-6 h-6 text-green-600 stroke-[2.5]" />
          ) : (
            <TrendingDown className="w-6 h-6 text-red-600 stroke-[2.5]" />
          )}

          <div className="leading-tight">
            <div className="text-xs uppercase font-medium text-gray-500">
              P / L
            </div>
            <div
              className={`text-lg font-bold ${
                isProfit ? "text-green-600" : "text-red-600"
              }`}
            >
              {totalReturn}%
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate("/add-asset")}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md bg-black text-white hover:bg-gray-800 transition"
          >
            <Plus className="w-5 h-5 stroke-[2.5]" />
            Add Asset
          </button>

          <button
            onClick={onRemoveAsset}
            className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-md border border-gray-300 hover:bg-gray-100 transition"
          >
            <Minus className="w-5 h-5 stroke-[2.5]" />
            Remove Asset
          </button>
        </div>
      </div>
    </header>
  );
};

export default PortfolioHeader;
