import React, { useState } from "react"
import { useSelector, useDispatch } from "react-redux"
import { addTransaction, deleteTransaction, updateTransaction } from "../store/TransactionSlice"
import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  IconButton,
  MenuItem,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TableSortLabel,
  TextField,
  Typography,
  useTheme,
  InputAdornment,
} from "@mui/material"
import AddIcon from "@mui/icons-material/Add"
import EditIcon from "@mui/icons-material/Edit"
import DeleteIcon from "@mui/icons-material/Delete"
import SearchIcon from "@mui/icons-material/Search"

function Transactions() {
  const theme = useTheme()
  const isDark = theme.palette.mode === "dark"
  const transactions = useSelector(function (state) { return state.transaction || [] })
  const role = useSelector(function (state) { return state.role })
  const dispatch = useDispatch()

  const [showModal, setShowModal] = useState(false)
  const [editId, setEditId] = useState(null)
  const [searchText, setSearchText] = useState("")
  const [sortField, setSortField] = useState("date")
  const [sortOrder, setSortOrder] = useState("desc")

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "Expense",
  })

  // filter by search text
  let filtered = []
  for (let i = 0; i < transactions.length; i++) {
    const t = transactions[i]
    const text = searchText.toLowerCase()
    const match =
      t.category.toLowerCase().indexOf(text) !== -1 ||
      t.type.toLowerCase().indexOf(text) !== -1 ||
      t.date.indexOf(text) !== -1 ||
      String(t.amount).indexOf(text) !== -1

    if (match) {
      filtered.push(t)
    }
  }

  // sort the filtered list
  filtered.sort(function (a, b) {
    let valA = a[sortField]
    let valB = b[sortField]

    if (typeof valA === "string") {
      valA = valA.toLowerCase()
      valB = valB.toLowerCase()
    }

    if (valA < valB) return sortOrder === "asc" ? -1 : 1
    if (valA > valB) return sortOrder === "asc" ? 1 : -1
    return 0
  })

  function handleSort(field) {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortOrder("asc")
    }
  }

  function openAdd() {
    setEditId(null)
    setForm({ date: "", amount: "", category: "", type: "Expense" })
    setShowModal(true)
  }

  function openEdit(transaction) {
    setEditId(transaction.id)
    setForm({
      date: transaction.date,
      amount: transaction.amount,
      category: transaction.category,
      type: transaction.type,
    })
    setShowModal(true)
  }

  function handleSave() {
    if (!form.date || !form.amount || !form.category) return

    if (editId) {
      dispatch(updateTransaction({
        id: editId,
        date: form.date,
        amount: Number(form.amount),
        category: form.category,
        type: form.type,
      }))
    } else {
      dispatch(addTransaction({
        id: Date.now(),
        date: form.date,
        amount: Number(form.amount),
        category: form.category,
        type: form.type,
      }))
    }

    setShowModal(false)
    setEditId(null)
    setForm({ date: "", amount: "", category: "", type: "Expense" })
  }

  function handleDelete(id) {
    dispatch(deleteTransaction(id))
  }

  function formatMoney(num) {
    return "₹" + num.toLocaleString("en-IN")
  }

  const columns = [
    { id: "date", label: "Date" },
    { id: "amount", label: "Amount" },
    { id: "category", label: "Category" },
    { id: "type", label: "Type" },
  ]

  return (
    <Box>
      {/* Page header */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          mb: 3,
          flexWrap: "wrap",
          gap: 1.5,
        }}
      >
        <Typography variant="h1">Transactions</Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={openAdd}
          disabled={role !== "admin"}
          sx={{
            background: "linear-gradient(135deg, #6c5ce7, #a78bfa)",
            px: 3,
            py: 1.2,
            "&:hover": {
              background: "linear-gradient(135deg, #5a4bd1, #9575f5)",
              transform: "translateY(-1px)",
              boxShadow: "0 4px 15px rgba(108, 92, 231, 0.4)",
            },
            "&:disabled": {
              opacity: 0.5,
              background: "linear-gradient(135deg, #6c5ce7, #a78bfa)",
              color: "#fff",
            },
          }}
        >
          Add Transaction
        </Button>
      </Box>

      {/* Search bar */}
      <Box sx={{ mb: 2 }}>
        <TextField
          placeholder="Search transactions..."
          value={searchText}
          onChange={function (e) { setSearchText(e.target.value) }}
          size="small"
          sx={{ width: { xs: "100%", sm: 400 } }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "text.secondary", fontSize: 20 }} />
              </InputAdornment>
            ),
          }}
        />
      </Box>

      {/* Table */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{ border: 1, borderColor: "divider" }}
      >
        <Table>
          <TableHead>
            <TableRow>
              {columns.map(function (col) {
                return (
                  <TableCell
                    key={col.id}
                    sortDirection={sortField === col.id ? sortOrder : false}
                    sx={{
                      fontWeight: 600,
                      fontSize: "13px",
                      textTransform: "uppercase",
                      letterSpacing: "0.5px",
                      color: "text.secondary",
                    }}
                  >
                    <TableSortLabel
                      active={sortField === col.id}
                      direction={sortField === col.id ? sortOrder : "asc"}
                      onClick={function () { handleSort(col.id) }}
                    >
                      {col.label}
                    </TableSortLabel>
                  </TableCell>
                )
              })}
              {role === "admin" && (
                <TableCell
                  sx={{
                    fontWeight: 600,
                    fontSize: "13px",
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    color: "text.secondary",
                  }}
                >
                  Actions
                </TableCell>
              )}
            </TableRow>
          </TableHead>
          <TableBody>
            {filtered.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={role === "admin" ? 5 : 4}
                  sx={{ textAlign: "center", py: 5, color: "text.secondary" }}
                >
                  No transactions found
                </TableCell>
              </TableRow>
            )}
            {filtered.map(function (item) {
              return (
                <TableRow
                  key={item.id}
                  hover
                  sx={{
                    "&:last-child td": { borderBottom: 0 },
                    transition: "background 0.15s",
                  }}
                >
                  <TableCell>{item.date}</TableCell>
                  <TableCell sx={{ fontWeight: 500 }}>{formatMoney(item.amount)}</TableCell>
                  <TableCell>{item.category}</TableCell>
                  <TableCell>
                    <Chip
                      label={item.type}
                      size="small"
                      sx={{
                        fontWeight: 600,
                        fontSize: "12px",
                        ...(item.type === "Income"
                          ? {
                              bgcolor: isDark ? "#0f2918" : "#d4f5e2",
                              color: isDark ? "#34d399" : "#0d9e4f",
                            }
                          : {
                              bgcolor: isDark ? "#2a1515" : "#fde2e2",
                              color: isDark ? "#f87171" : "#e53e3e",
                            }),
                      }}
                    />
                  </TableCell>
                  {role === "admin" && (
                    <TableCell>
                      <IconButton
                        size="small"
                        onClick={function () { openEdit(item) }}
                        title="Edit"
                        sx={{
                          mr: 0.5,
                          width: 36,
                          height: 36,
                          borderRadius: "10px",
                          bgcolor: isDark ? "#2a2a3e" : "#ede9fe",
                          color: isDark ? "#a78bfa" : "#6c5ce7",
                          transition: "all 0.2s",
                          "&:hover": {
                            bgcolor: "#6c5ce7",
                            color: "#fff",
                          },
                        }}
                      >
                        <EditIcon fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={function () { handleDelete(item.id) }}
                        title="Delete"
                        sx={{
                          width: 36,
                          height: 36,
                          borderRadius: "10px",
                          bgcolor: isDark ? "#2a1a1a" : "#fee2e2",
                          color: isDark ? "#f87171" : "#ef4444",
                          transition: "all 0.2s",
                          "&:hover": {
                            bgcolor: "#ef4444",
                            color: "#fff",
                          },
                        }}
                      >
                        <DeleteIcon fontSize="small" />
                      </IconButton>
                    </TableCell>
                  )}
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add/Edit Dialog */}
      <Dialog
        open={showModal}
        onClose={function () { setShowModal(false) }}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            p: 1,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, fontSize: "20px" }}>
          {editId ? "Edit Transaction" : "Add Transaction"}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label="Date"
                type="date"
                fullWidth
                value={form.date}
                onChange={function (e) {
                  setForm({ ...form, date: e.target.value })
                }}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>
            <Grid size={{ xs: 12, sm: 6 }}>
              <TextField
                label="Amount"
                type="number"
                fullWidth
                placeholder="Enter amount"
                value={form.amount}
                onChange={function (e) {
                  setForm({ ...form, amount: e.target.value })
                }}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                label="Category"
                fullWidth
                placeholder="e.g. Groceries, Rent, Salary"
                value={form.category}
                onChange={function (e) {
                  setForm({ ...form, category: e.target.value })
                }}
              />
            </Grid>
            <Grid size={{ xs: 12 }}>
              <TextField
                label="Type"
                select
                fullWidth
                value={form.type}
                onChange={function (e) {
                  setForm({ ...form, type: e.target.value })
                }}
              >
                <MenuItem value="Income">Income</MenuItem>
                <MenuItem value="Expense">Expense</MenuItem>
              </TextField>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1.5 }}>
          <Button
            fullWidth
            onClick={function () { setShowModal(false) }}
            sx={{
              py: 1.2,
              bgcolor: isDark ? "#16162b" : "#f1f5f9",
              color: isDark ? "#94a3b8" : "#64748b",
              "&:hover": {
                bgcolor: isDark ? "#2a2a3e" : "#e2e8f0",
              },
            }}
          >
            Cancel
          </Button>
          <Button
            fullWidth
            variant="contained"
            onClick={handleSave}
            sx={{
              py: 1.2,
              background: "linear-gradient(135deg, #6c5ce7, #a78bfa)",
              "&:hover": {
                background: "linear-gradient(135deg, #5a4bd1, #9575f5)",
                boxShadow: "0 4px 15px rgba(108, 92, 231, 0.4)",
              },
            }}
          >
            {editId ? "Update" : "Add"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  )
}

export default Transactions