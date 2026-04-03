import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";
import gsap from "gsap";

const SummaryCards = () => {
  const { data } = useSelector((state) => state.transactions);
  const cardsRef = useRef(null);

  // CALCULATIONS
  const income = data
    .filter((t) => t.type === "income")
    .reduce((a, b) => a + b.amount, 0);

  const expense = data
    .filter((t) => t.type === "expense")
    .reduce((a, b) => a + b.amount, 0);

  const balance = income - expense;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".summary-card", {
        y: 60,
        stagger: 0.12,
        duration: 0.9,
        ease: "power3.out",
      });
    }, cardsRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={cardsRef}
      className="grid md:grid-cols-3 gap-6 mb-12"
    >
      
      {/* BALANCE */}
      <div className="summary-card bg-[#121826] p-6 rounded-2xl shadow-lg hover:scale-[1.03] transition">
        <h3 className="text-gray-400">Total Balance</h3>
        <p className="text-2xl font-semibold mt-2">
          ₹{balance}
        </p>
      </div>

      {/* INCOME */}
      <div className="summary-card bg-[#121826] p-6 rounded-2xl shadow-lg hover:scale-[1.03] transition">
        <h3 className="text-gray-400">Income</h3>
        <p className="text-2xl font-semibold mt-2 text-green-400">
          ₹{income}
        </p>
      </div>

      {/* EXPENSE */}
      <div className="summary-card bg-[#121826] p-6 rounded-2xl shadow-lg hover:scale-[1.03] transition">
        <h3 className="text-gray-400">Expenses</h3>
        <p className="text-2xl font-semibold mt-2 text-red-400">
          ₹{expense}
        </p>
      </div>

    </div>
  );
};

export default SummaryCards;