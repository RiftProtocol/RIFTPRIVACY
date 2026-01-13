// src/routes/AppRoutes.jsx

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Connected from "../pages/WalletConnected/page";
import Home from "../pages/Home/Home";
import { Stats } from "../pages/Stats/Home";
import { MixerHome } from "../pages/WalletNotConnected/MixerHome";

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/wallet-not-connected" element={<MixerHome />} />
        <Route path="/wallet-connected" element={<Connected />} />
        <Route path="/stats" element={<Stats />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
