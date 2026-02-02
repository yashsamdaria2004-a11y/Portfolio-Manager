import { Home } from "lucide-react";
import AddAssetPage from "./components/AddAssetPage";
import AssetAllocationCard from "./components/AssetAllocationCard";
import HoldingsTable from "./components/HoldingsTable";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import PortfolioHeader from "./components/PortfolioHeader";

function App() {
  return (
    <>
     <PortfolioHeader
        portfolioValue={1250000}
        totalReturn={14.2}
        onAddAsset={() => { }}
        onRemoveAsset={() => { }}
      />
      <AssetAllocationCard
        allocation={{
          equity: 50000,
          bonds: 30000,
          commodity: 15000,
          crypto: 10000,
          cash: 5000
        }}
        riskscore="Balanced"
      />
    <HoldingsTable/> 
    </>
  );
}

export default App;
