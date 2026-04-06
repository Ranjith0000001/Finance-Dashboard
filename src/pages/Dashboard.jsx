import React from "react"
import { useSelector } from "react-redux"
import {
  Box,
  Grid,
  Paper,
  Typography,
  useTheme,
} from "@mui/material"
import TrendingUpIcon from "@mui/icons-material/TrendingUp"
import TrendingDownIcon from "@mui/icons-material/TrendingDown"
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  BarChart,
  Bar,
  CartesianGrid,
  Area,
  AreaChart,
} from "recharts"

function Dashboard() {
  const theme = useTheme()
  const isDark = theme.palette.mode === "dark"

  const transactions = useSelector(function (state) {
    return state.transaction || []
  })

  // calculate totals
  let totalIncome = 0
  let totalExpense = 0

  for (let i = 0; i < transactions.length; i++) {
    if (transactions[i].type === "Income") {
      totalIncome = totalIncome + transactions[i].amount
    } else {
      totalExpense = totalExpense + transactions[i].amount
    }
  }

  const balance = totalIncome - totalExpense

  // build balance trend data (by date)
  const trendMap = {}

  for (let i = 0; i < transactions.length; i++) {
    const t = transactions[i]
    const dateKey = t.date

    if (!trendMap[dateKey]) {
      trendMap[dateKey] = { income: 0, expense: 0 }
    }

    if (t.type === "Income") {
      trendMap[dateKey].income = trendMap[dateKey].income + t.amount
    } else {
      trendMap[dateKey].expense = trendMap[dateKey].expense + t.amount
    }
  }

  const trendDates = Object.keys(trendMap).sort()
  const trendArray = []
  let runningBalance = 0

  for (let i = 0; i < trendDates.length; i++) {
    const d = trendDates[i]
    runningBalance = runningBalance + trendMap[d].income - trendMap[d].expense
    trendArray.push({
      date: d.slice(5),
      balance: runningBalance,
      income: trendMap[d].income,
      expense: trendMap[d].expense,
    })
  }

  // build pie data for expense categories
  const categoryMap = {}

  for (let i = 0; i < transactions.length; i++) {
    const t = transactions[i]
    if (t.type === "Expense") {
      if (!categoryMap[t.category]) {
        categoryMap[t.category] = 0
      }
      categoryMap[t.category] = categoryMap[t.category] + t.amount
    }
  }

  const pieData = []
  const categoryNames = Object.keys(categoryMap)
  for (let i = 0; i < categoryNames.length; i++) {
    pieData.push({
      name: categoryNames[i],
      value: categoryMap[categoryNames[i]],
    })
  }

  // monthly bar data
  const monthlyMap = {}

  for (let i = 0; i < transactions.length; i++) {
    const t = transactions[i]
    const month = t.date ? t.date.slice(0, 7) : "Unknown"

    if (!monthlyMap[month]) {
      monthlyMap[month] = { income: 0, expense: 0 }
    }

    if (t.type === "Income") {
      monthlyMap[month].income = monthlyMap[month].income + t.amount
    } else {
      monthlyMap[month].expense = monthlyMap[month].expense + t.amount
    }
  }

  const months = Object.keys(monthlyMap).sort()
  const barData = []
  for (let i = 0; i < months.length; i++) {
    barData.push({
      month: months[i],
      Income: monthlyMap[months[i]].income,
      Expense: monthlyMap[months[i]].expense,
    })
  }

  const COLORS = ["#6c5ce7", "#e17055", "#00b894", "#fdcb6e", "#0984e3", "#d63031"]

  function formatMoney(num) {
    return "₹" + num.toLocaleString("en-IN")
  }

  const gridStroke = isDark ? "#2a2a3e" : "#e5e7eb"
  const tooltipStyle = {
    borderRadius: "12px",
    border: "none",
    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
    backgroundColor: isDark ? "#1a1a2e" : "#fff",
    color: isDark ? "#e0e0e0" : "#1a1a2e",
  }

  // stat cards config
  const statCards = [
    {
      label: "Total Income",
      value: formatMoney(totalIncome),
      color: "#10b981",
      iconBg: "linear-gradient(135deg, #d4f5e2, #a8e6cf)",
      iconColor: "#0d9e4f",
      icon: TrendingUpIcon,
    },
    {
      label: "Total Expense",
      value: formatMoney(totalExpense),
      color: "#ef4444",
      iconBg: "linear-gradient(135deg, #fde2e2, #f5a5a5)",
      iconColor: "#e53e3e",
      icon: TrendingDownIcon,
    },
    {
      label: "Balance",
      value: formatMoney(balance),
      color: balance >= 0 ? "#3b82f6" : "#ef4444",
      iconBg: "linear-gradient(135deg, #dbeafe, #93c5fd)",
      iconColor: "#2563eb",
      icon: AccountBalanceWalletIcon,
    },
  ]

  return (
    <Box>
      {/* Stats cards */}
      <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
        {statCards.map(function (card) {
          const Icon = card.icon
          return (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={card.label}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  border: 1,
                  borderColor: "divider",
                  transition: "all 0.3s",
                  overflow: "hidden",
                  position: "relative",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: isDark
                      ? "0 8px 25px rgba(0,0,0,0.3)"
                      : "0 8px 25px rgba(0,0,0,0.08)",
                  },
                }}
              >
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: "12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    background: card.iconBg,
                    mb: 2,
                  }}
                >
                  <Icon sx={{ color: card.iconColor, fontSize: 24 }} />
                </Box>
                <Typography
                  variant="subtitle2"
                  sx={{ color: "text.secondary", mb: 0.75 }}
                >
                  {card.label}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "28px",
                    fontWeight: 700,
                    color: card.color,
                  }}
                >
                  {card.value}
                </Typography>
              </Paper>
            </Grid>
          )
        })}
      </Grid>

      {/* Charts row 1 */}
      <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
        {/* Balance trend - Area chart */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={0} sx={{ p: 3, border: 1, borderColor: "divider" }}>
            <Typography variant="h3" sx={{ mb: 2.5 }}>
              📈 Balance Trend
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={trendArray}>
                <defs>
                  <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6c5ce7" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#6c5ce7" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: theme.palette.text.secondary }} />
                <YAxis tick={{ fontSize: 12, fill: theme.palette.text.secondary }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area
                  type="monotone"
                  dataKey="balance"
                  stroke="#6c5ce7"
                  strokeWidth={2}
                  fill="url(#balanceGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Expense breakdown - Pie chart */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={0} sx={{ p: 3, border: 1, borderColor: "divider" }}>
            <Typography variant="h3" sx={{ mb: 2.5 }}>
              🥧 Expense Breakdown
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                  label={function (entry) { return entry.name }}
                >
                  {pieData.map(function (entry, index) {
                    return (
                      <Cell
                        key={index}
                        fill={COLORS[index % COLORS.length]}
                      />
                    )
                  })}
                </Pie>
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Charts row 2 */}
      <Grid container spacing={2.5}>
        {/* Monthly comparison - Bar chart */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={0} sx={{ p: 3, border: 1, borderColor: "divider" }}>
            <Typography variant="h3" sx={{ mb: 2.5 }}>
              📊 Monthly Income vs Expense
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={barData}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: theme.palette.text.secondary }} />
                <YAxis tick={{ fontSize: 12, fill: theme.palette.text.secondary }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Bar dataKey="Income" fill="#00b894" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Expense" fill="#e17055" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Income vs Expense line */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={0} sx={{ p: 3, border: 1, borderColor: "divider" }}>
            <Typography variant="h3" sx={{ mb: 2.5 }}>
              📉 Daily Income & Expense
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendArray}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis dataKey="date" tick={{ fontSize: 12, fill: theme.palette.text.secondary }} />
                <YAxis tick={{ fontSize: 12, fill: theme.palette.text.secondary }} />
                <Tooltip contentStyle={tooltipStyle} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="income"
                  stroke="#00b894"
                  strokeWidth={2}
                  dot={{ r: 4, fill: "#00b894" }}
                  name="Income"
                />
                <Line
                  type="monotone"
                  dataKey="expense"
                  stroke="#e17055"
                  strokeWidth={2}
                  dot={{ r: 4, fill: "#e17055" }}
                  name="Expense"
                />
              </LineChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  )
}

export default Dashboard