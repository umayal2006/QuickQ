import { Routes, Route } from "react-router-dom";
import MerchantDashboard from "./pages/MerchantDashboard";
import MerchantProfile from "./pages/MerchantProfile";

const MerchantHubApp = () => (
  <Routes>
    <Route path="/" element={<MerchantDashboard />} />
    <Route path="/profile" element={<MerchantProfile />} />
  </Routes>
);

export default MerchantHubApp;
