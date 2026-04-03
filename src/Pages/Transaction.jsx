import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { setSearch, setFilter } from "../features/Transactions/transactionslice";

const Transaction = () => {
  const dispatch = useDispatch();

  const { data, search, filter } = useSelector((state) => state.transactions);
  const role = useSelector((state) => state.role.role);

  // FILTER LOGIC
  const filteredData = data
    .filter((t) =>
      t.category.toLowerCase().includes(search.toLowerCase())
    )
    .filter((t) =>
      filter === "all" ? true : t.type === filter
    );

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white p-6">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
        
        <h1 className="text-3xl font-bold">Transactions</h1>

        {/* CONTROLS */}
        <div className="flex gap-3 flex-wrap">

          {/* SEARCH */}
          <input
            type="text"
            placeholder="Search category..."
            value={search}
            onChange={(e) => dispatch(setSearch(e.target.value))}
            className="px-4 py-2 rounded-lg bg-[#121826] border border-gray-700 outline-none"
          />

          {/* FILTER */}
          <select
            value={filter}
            onChange={(e) => dispatch(setFilter(e.target.value))}
            className="px-4 py-2 rounded-lg bg-[#121826] border border-gray-700"
          >
            <option value="all">All</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          {/* ROLE BASED BUTTON */}
          {role === "admin" && (
            <button className="bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700">
              Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="text-left border-b border-gray-700">
              <th className="p-3">Date</th>
              <th className="p-3">Category</th>
              <th className="p-3">Amount</th>
              <th className="p-3">Type</th>
            </tr>
          </thead>

          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((t) => (
                <tr
                  key={t.id}
                  className="border-b border-gray-800 hover:bg-[#121826] transition"
                >
                  <td className="p-3">{t.date}</td>
                  <td className="p-3">{t.category}</td>
                  <td className="p-3">₹{t.amount}</td>
                  <td
                    className={`p-3 ${
                      t.type === "income"
                        ? "text-green-400"
                        : "text-red-400"
                    }`}
                  >
                    {t.type}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center p-6 text-gray-400">
                  No transactions found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transaction;