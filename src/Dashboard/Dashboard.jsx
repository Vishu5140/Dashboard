import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import gsap from "gsap";
import LocomotiveScroll from "locomotive-scroll";

import {
  Chart as ChartJS,
  LineElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Line, Pie } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

const Dashboard = () => {
  const containerRef = useRef(null);
  const { data } = useSelector((state) => state.transactions);

  useEffect(() => {
    let scroll;

    
    if (window.innerWidth > 768) {
      scroll = new LocomotiveScroll({
        el: containerRef.current,
        smooth: true,
      });
    }

    const ctx = gsap.context(() => {
      gsap.from(".heading", {
        y: 80,
        duration: 1,
        ease: "power4.out",
      });

      gsap.from(".card", {
        y: 60,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
      });

      gsap.from(".chart", {
        y: 70,
        stagger: 0.15,
        delay: 0.2,
        duration: 1,
        ease: "power3.out",
      });

      gsap.from(".insight", {
        y: 50,
        delay: 0.3,
        duration: 0.9,
        ease: "power3.out",
      });
    }, containerRef);

    return () => {
      scroll && scroll.destroy();
      ctx.revert();
    };
  }, []);

  const income = data
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = data
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  const lineData = {
    labels: data.map((t) => t.date),
    datasets: [
      {
        label: "Amount",
        data: data.map((t) => t.amount),
        borderColor: "#3b82f6",
        tension: 0.4,
      },
    ],
  };

  const categoryMap = {};
  data.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const pieData = {
    labels: Object.keys(categoryMap),
    datasets: [
      {
        data: Object.values(categoryMap),
        backgroundColor: [
          "#3b82f6",
          "#ef4444",
          "#22c55e",
          "#f59e0b",
        ],
      },
    ],
  };

  const highestCategory =
    Object.keys(categoryMap).length > 0
      ? Object.entries(categoryMap).sort((a, b) => b[1] - a[1])[0][0]
      : "N/A";

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: { color: "#fff" },
      },
    },
    scales: {
      x: { ticks: { color: "#9ca3af" } },
      y: { ticks: { color: "#9ca3af" } },
    },
  };

  return (
    <div
      ref={containerRef}
      data-scroll-container
      className="bg-[#0B0F19] text-white min-h-screen p-4 sm:p-6"
    >
\      <h1 className="heading text-2xl sm:text-3xl md:text-4xl font-bold mb-8">
        Dashboard Overview
      </h1>

\      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-12">
        <div className="card bg-[#121826] p-5 md:p-6 rounded-2xl shadow-lg hover:scale-[1.02] transition">
          <h3 className="text-gray-400">Total Balance</h3>
          <p className="text-xl md:text-2xl font-semibold mt-2">₹{balance}</p>
        </div>

        <div className="card bg-[#121826] p-5 md:p-6 rounded-2xl shadow-lg hover:scale-[1.02] transition">
          <h3 className="text-gray-400">Income</h3>
          <p className="text-xl md:text-2xl font-semibold mt-2 text-green-400">
            ₹{income}
          </p>
        </div>

        <div className="card bg-[#121826] p-5 md:p-6 rounded-2xl shadow-lg hover:scale-[1.02] transition">
          <h3 className="text-gray-400">Expenses</h3>
          <p className="text-xl md:text-2xl font-semibold mt-2 text-red-400">
            ₹{expense}
          </p>
        </div>
      </div>

\      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
        <div className="chart bg-[#121826] p-4 md:p-6 rounded-2xl shadow-lg">
          <h2 className="mb-4 text-lg font-semibold">Balance Trend</h2>

          <div className="h-62.5 sm:h-75 md:h-87.5">
            <Line data={lineData} options={chartOptions} />
          </div>
        </div>

        <div className="chart bg-[#121826] p-4 md:p-6 rounded-2xl shadow-lg">
          <h2 className="mb-4 text-lg font-semibold">
            Spending Breakdown
          </h2>

\          <div className="h-62.5 sm:h-75 md:h-87.5">
            <Pie data={pieData} options={chartOptions} />
          </div>
        </div>
      </div>

      {/* INSIGHTS */}
      <div className="insight bg-[#121826] p-5 md:p-6 rounded-2xl shadow-lg">
        <h2 className="text-lg md:text-xl font-semibold mb-3">Insights</h2>
        <p className="text-gray-400 text-sm md:text-base">
          Your highest spending category is{" "}
          <span className="text-white font-medium">
            {highestCategory}
          </span>.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;