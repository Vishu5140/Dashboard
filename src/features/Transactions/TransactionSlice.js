import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  data: [
    { id: 1, date: "2026-03-01", amount: 5000, category: "Salary", type: "income" },
    { id: 2, date: "2026-03-02", amount: 200, category: "Food", type: "expense" },
    { id: 3, date: "2026-03-03", amount: 1000, category: "Shopping", type: "expense" },
     {
        id: 4,
        date: "2024-06-02",
         amount: 1150,
        category: "Online subscription",
        type:"expense",
    },
    {
        id: 5,
        date: "2024-06-05",
        amount: 3000,
        category: "Freelance",
        type:"income",
    },
    {
        id: 6,    
        date: "2024-06-10",
        amount: 450,
        category: "Utilities",
        type:"expense",
    },{
        id: 7,
        date: "2024-06-12",
        amount: 800,
        category: "Dining Out",
        type:"expense",
    }
  ],
  search: "",
  filter: "all",
};

const TransactionSlice = createSlice({
  name: "transactions",
  initialState,
  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    addTransaction: (state, action) => {
      state.data.push(action.payload);
    },
  },
});

export const { setSearch, setFilter, addTransaction } = TransactionSlice.actions;
export default TransactionSlice.reducer;