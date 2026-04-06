import { createSlice } from '@reduxjs/toolkit'

// dummy mock data so dashboard looks good from the start
const mockData = [
  { id: 1, date: "2025-01-05", amount: 50000, category: "Salary", type: "Income" },
  { id: 2, date: "2025-01-08", amount: 3500, category: "Groceries", type: "Expense" },
  { id: 3, date: "2025-01-12", amount: 1200, category: "Transport", type: "Expense" },
  { id: 4, date: "2025-01-18", amount: 8000, category: "Shopping", type: "Expense" },
  { id: 5, date: "2025-01-25", amount: 2500, category: "Utilities", type: "Expense" },
  { id: 6, date: "2025-02-01", amount: 50000, category: "Salary", type: "Income" },
  { id: 7, date: "2025-02-05", amount: 4000, category: "Groceries", type: "Expense" },
  { id: 8, date: "2025-02-10", amount: 15000, category: "Rent", type: "Expense" },
  { id: 9, date: "2025-02-14", amount: 5000, category: "Shopping", type: "Expense" },
  { id: 10, date: "2025-02-20", amount: 10000, category: "Freelance", type: "Income" },
  { id: 11, date: "2025-03-01", amount: 50000, category: "Salary", type: "Income" },
  { id: 12, date: "2025-03-07", amount: 3800, category: "Groceries", type: "Expense" },
  { id: 13, date: "2025-03-12", amount: 15000, category: "Rent", type: "Expense" },
  { id: 14, date: "2025-03-15", amount: 2000, category: "Transport", type: "Expense" },
  { id: 15, date: "2025-03-28", amount: 7000, category: "Entertainment", type: "Expense" },
]

// load from localStorage, if nothing saved use mockData
function loadFromStorage() {
  try {
    const saved = localStorage.getItem("transactions")
    if (saved) {
      return JSON.parse(saved)
    }
  } catch (err) {
    console.log("Error loading transactions:", err)
  }
  return mockData
}

// save to localStorage
function saveToStorage(data) {
  try {
    localStorage.setItem("transactions", JSON.stringify(data))
  } catch (err) {
    console.log("Error saving transactions:", err)
  }
}

export const transactionSlice = createSlice({
  name: 'transactions',
  initialState: loadFromStorage(),
  reducers: {
    addTransaction: function(state, action) {
      state.push(action.payload)
      saveToStorage(state)
    },
    deleteTransaction: function(state, action) {
      const filtered = state.filter(function(item) {
        return item.id !== action.payload
      })
      saveToStorage(filtered)
      return filtered
    },
    updateTransaction: function(state, action) {
      const index = state.findIndex(function(item) {
        return item.id === action.payload.id
      })
      if (index !== -1) {
        state[index] = action.payload
      }
      saveToStorage(state)
    }
  },
})

export const { addTransaction, deleteTransaction, updateTransaction } = transactionSlice.actions

export default transactionSlice.reducer