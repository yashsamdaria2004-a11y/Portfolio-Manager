import React, { useState } from "react";
import { CheckIcon } from "@heroicons/react/24/solid";

const assetTypes = ["EQUITY", "BOND", "COMMODITY", "CRYPTO", "CASH"];

export default function AddAssetPage() {
  const [assetType, setAssetType] = useState("");
  const [symbol, setSymbol] = useState("");
  const [name, setName] = useState("");

  const [quantity, setQuantity] = useState("");
  const [amount, setAmount] = useState("");

  const [avgBuyPrice, setAvgBuyPrice] = useState("");
  const [currentPrice, setCurrentPrice] = useState(null);

  const [currency, setCurrency] = useState("INR");

  const [suggestions, setSuggestions] = useState([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);


  const selectSuggestion = (item) => {
    setSymbol(item.symbol);
    setName(item.name);
    setCurrentPrice(item.currentPrice);
    setSuggestions([]);
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow-md mt-6">
      <h2 className="text-2xl font-bold mb-4">Add New Asset</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">
            Asset Type *
          </label>
          <select
            className="mt-1 w-full rounded-md border p-2"
            value={assetType}
            onChange={(e) => setAssetType(e.target.value)}
          >
            <option value="">Select type</option>
            {assetTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </div>

        {assetType !== "CASH" && (
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700">
              Symbol *
            </label>
            <input
              type="text"
              value={symbol}
              onChange={(e) => handleSymbolChange(e.target.value)}
              className="mt-1 w-full rounded-md border p-2"
              placeholder="AAPL / BTC"
            />

            {loadingSuggestions && (
              <p className="text-xs text-gray-400 mt-1">Loading…</p>
            )}

            {suggestions.length > 0 && (
              <ul className="absolute z-10 w-full bg-white border rounded-md shadow-lg">
                {suggestions.map((item) => (
                  <li
                    key={item.symbol}
                    onClick={() => selectSuggestion(item)}
                    className="px-3 py-2 hover:bg-blue-50 cursor-pointer"
                  >
                    <div className="font-semibold">{item.symbol}</div>
                    <div className="text-sm text-gray-600">{item.name}</div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {assetType !== "CASH" && (
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Name *
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1 w-full rounded-md border p-2"
            />
          </div>
        )}

        {assetType === "CASH" && (
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Amount *
            </label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1 w-full rounded-md border p-2"
            />
          </div>
        )}

        {assetType !== "CASH" && (
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Quantity *
            </label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="mt-1 w-full rounded-md border p-2"
            />
          </div>
        )}

        {assetType !== "CASH" && (
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Average Buy Price
            </label>
            <input
              type="number"
              value={avgBuyPrice}
              onChange={(e) => setAvgBuyPrice(e.target.value)}
              className="mt-1 w-full rounded-md border p-2"
            />
          </div>
        )}
        <div className="pt-4 flex space-x-3">
          <button className="flex-1 py-2 border rounded-lg">
            Reset
          </button>
          <button className="flex-1 py-2 bg-blue-600 text-white rounded-lg">
            Add Asset
          </button>
        </div>
      </div>
    </div>
  );
}
