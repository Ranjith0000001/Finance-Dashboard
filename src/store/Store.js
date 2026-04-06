import { configureStore } from '@reduxjs/toolkit'
import transactionReducer from './TransactionSlice'
import roleReducer from './roleSlice'

export const store = configureStore({
  reducer: {
    transaction: transactionReducer,
    role: roleReducer,
  },
})