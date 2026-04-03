import React from "react";
import { Link } from "react-router-dom";
const Sidebar = ({ isOpen, setIsOpen }) => {
  return (
    <div
      className={`fixed top-0 left-0 h-full w-56 bg-[#020617] border-r border-white/10 z-50
      transform transition-transform duration-300
      ${isOpen ? "translate-x-0" : "-translate-x-full"} md:hidden`}
    >
      {/* Close Button */}
      <div className="flex justify-end p-4">
        <button onClick={() => setIsOpen(false)}>✖</button>
      </div>

      {/* Menu Items */}
      <ul className="space-y-4 p-4">
        <li className="hover:text-blue-400 cursor-pointer"><Link to="/dashboard">Dashboard</Link></li>
        <li className="hover:text-blue-400 cursor-pointer"><Link to="/transactions">Transactions</Link></li>
        <li className="hover:text-blue-400 cursor-pointer"><Link to="/insight">Insights</Link></li>
        <li className="hover:text-blue-400 cursor-pointer"><Link to="/chart">Charts</Link></li>
      </ul>
    </div>
  );
};

export default Sidebar;