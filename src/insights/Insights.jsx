import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import gsap from "gsap";

const Insights = () => {
  const { data } = useSelector((state) => state.transactions);
  const ref = useRef(null);

  // CALCULATIONS
  const income = data
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = data
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  // CATEGORY ANALYSIS
  const categoryMap = {};
  data.forEach((t) => {
    if (t.type === "expense") {
      categoryMap[t.category] =
        (categoryMap[t.category] || 0) + t.amount;
    }
  });

  const sortedCategories = Object.entries(categoryMap).sort(
    (a, b) => b[1] - a[1]
  );

  const highestCategory =
    sortedCategories.length > 0 ? sortedCategories[0][0] : "N/A";

  const highestAmount =
    sortedCategories.length > 0 ? sortedCategories[0][1] : 0;

  // SIMPLE INSIGHT LOGIC
  let insightText = "No enough data to generate insights.";

  if (expense > income) {
    insightText = "Your expenses are higher than your income. Consider reducing spending.";
  } else if (expense > 0) {
    const percent = ((expense / income) * 100).toFixed(1);
    insightText = `You are spending ${percent}% of your income.`;
  }

  // GSAP animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".insight-card", {
        y: 60,
        stagger: 0.15,
        duration: 1,
        ease: "power3.out",
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="grid md:grid-cols-3 gap-6 mt-6">

      {/* MAIN INSIGHT */}
      <div className="insight-card bg-[#121826] p-6 rounded-2xl shadow-lg">
        <h3 className="text-gray-400 mb-2">Overview</h3>
        <p className="text-white">{insightText}</p>
      </div>

      {/* HIGHEST CATEGORY */}
      <div className="insight-card bg-[#121826] p-6 rounded-2xl shadow-lg">
        <h3 className="text-gray-400 mb-2">Top Spending</h3>
        <p className="text-white font-medium">
          {highestCategory} (₹{highestAmount})
        </p>
      </div>

      {/* SAVINGS */}
      <div className="insight-card bg-[#121826] p-6 rounded-2xl shadow-lg">
        <h3 className="text-gray-400 mb-2">Savings</h3>
        <p className="text-white">
          ₹{income - expense}
        </p>
      </div>

    </div>
  );
};

export default Insights;