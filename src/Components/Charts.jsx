import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import gsap from "gsap";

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

const Charts = () => {
  const { data } = useSelector((state) => state.transactions);
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".chart-box", {
        y: 70,
        opacity: 0,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
      });
    }, ref);

    return () => ctx.revert();
  }, []);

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

  // PIE CHART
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

  const options = {
    responsive: true,
    maintainAspectRatio: false, 
    plugins: {
      legend: {
        labels: {
          color: "#fff",         },
      },
    },
    scales: {
      x: {
        ticks: { color: "#9ca3af" },
      },
      y: {
        ticks: { color: "#9ca3af" },
      },
    },
  };

  return (
    <div
      ref={ref}
      className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12"
    >
      <div className="chart-box bg-[#121826] p-4 md:p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
        <h2 className="mb-4 text-lg font-semibold">
          Balance Trend
        </h2>

        <div className="h-62.5 sm:h-35 md:h-87.5">
          <Line data={lineData} options={options} />
        </div>
      </div>

      <div className="chart-box bg-[#121826] p-4 md:p-6 rounded-2xl shadow-lg hover:shadow-xl transition">
        <h2 className="mb-4 text-lg font-semibold">
          Spending Breakdown
        </h2>

        <div className="h-62.5 sm:h-35 md:h-87.5">
          <Pie data={pieData} options={options} />
        </div>
      </div>
    </div>
  );
};

export default Charts;