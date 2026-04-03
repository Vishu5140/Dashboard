import { configureStore } from "@reduxjs/toolkit";
import transactionReducer from "../features/Transactions/transactionslice";
import roleReducer from "../features/Role/roleslice";

export const store = configureStore({
  reducer: {
    transactions: transactionReducer,
    role: roleReducer,
  },
});