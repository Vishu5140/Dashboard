import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../Components/Navbar";
import Sidebar from "../Components/Sidebar";

const SideLayout = () => {
  const [isOpen, setIsOpen] = useState(false);

  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsOpen(true);  
      } else {
        setIsOpen(false);  
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] text-white">

      <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-white/10">
        <h1 className="font-semibold">💰 FinanceApp</h1>

        <button onClick={() => setIsOpen(!isOpen)} className="text-xl">
          ☰
        </button>
      </div>

      <div className="hidden md:block">
        <Navbar />
      </div>

      <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

      <main
        className={`p-4 md:p-6 transition-all duration-300 
        ${isOpen ? "ml-56" : "ml-0"} md:ml-0`}
      >
        <Outlet />
      </main>

    </div>
  );
};

export default SideLayout;