import React from "react";
import { HashRouter, Routes, Route } from "react-router-dom";

import SideLayout from "./Layout/SideLayout"; // 👈 new layout
import Home from "./Pages/Home";
import Transaction from "./Pages/Transaction";
import Dashboard from "./Dashboard/dashboard";
import SummaryCards from "./Dashboard/SummaryCards";
import Insights from "./insights/Insights";
import Charts from "./Components/Charts";

function App() {
  return (
    <HashRouter>
      <Routes>
        
       
        <Route path="/" element={<SideLayout />}>
          
          <Route index element={<Home />} />
          <Route path="transactions" element={<Transaction />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="summary" element={<SummaryCards />} />
          <Route path="insight" element={<Insights />} />
          <Route path="chart" element={<Charts />} />

        </Route>

      </Routes>
    </HashRouter>
  );
}

export default App;