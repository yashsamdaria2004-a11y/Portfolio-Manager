import AddAssetPage from "./components/AddAssetPage";
import AssetAllocationCard from "./components/AssetAllocationCard";
import HoldingsTable from "./components/HoldingsTable";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";

function App() {
  return (
    <>
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/holdings" element={<HoldingsTable />} />
        <Route path="/add-asset" element={<AddAssetPage />} />
      </Routes>
    </Router>

    </>
  );
}

export default App;
