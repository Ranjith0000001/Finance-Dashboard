import React from "react"
import { useSelector } from "react-redux"
import {
  Box,
  Grid,
  Paper,
  Typography,
  useTheme,
} from "@mui/material"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts"

function Insights() {
  const theme = useTheme()
  const isDark = theme.palette.mode === "dark"

  const transactions = useSelector(function (state) {
    return state.transaction || []
  })

  // totals
  let totalIncome = 0
  let totalExpense = 0

  for (let i = 0; i < transactions.length; i++) {
    if (transactions[i].type === "Income") {
      totalIncome = totalIncome + transactions[i].amount
    } else {
      totalExpense = totalExpense + transactions[i].amount
    }
  }

  const savingsRate = totalIncome > 0
    ? Math.round(((totalIncome - totalExpense) / totalIncome) * 100)
    : 0

  // category totals for expenses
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

  // find highest spending category
  let highestCategory = ""
  let highestAmount = 0
  const categoryNames = Object.keys(categoryMap)

  for (let i = 0; i < categoryNames.length; i++) {
    if (categoryMap[categoryNames[i]] > highestAmount) {
      highestAmount = categoryMap[categoryNames[i]]
      highestCategory = categoryNames[i]
    }
  }

  // category bar chart data
  const categoryBarData = []
  for (let i = 0; i < categoryNames.length; i++) {
    categoryBarData.push({
      category: categoryNames[i],
      amount: categoryMap[categoryNames[i]],
    })
  }

  categoryBarData.sort(function (a, b) {
    return b.amount - a.amount
  })

  // monthly data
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
  const monthlyBarData = []
  for (let i = 0; i < months.length; i++) {
    monthlyBarData.push({
      month: months[i],
      Income: monthlyMap[months[i]].income,
      Expense: monthlyMap[months[i]].expense,
      Savings: monthlyMap[months[i]].income - monthlyMap[months[i]].expense,
    })
  }

  // observation
  let observation = ""
  let isWarning = false
  if (transactions.length === 0) {
    observation = "No data available yet. Add some transactions to see insights."
  } else if (totalExpense > totalIncome) {
    observation = "⚠️ You are spending more than you earn. Consider cutting back on " + highestCategory + " expenses."
    isWarning = true
  } else if (savingsRate < 20) {
    observation = "💡 Your savings rate is " + savingsRate + "%. Try to save at least 20% of your income."
  } else {
    observation = "✅ Great job! You're saving " + savingsRate + "% of your income. Keep it up!"
  }

  // pie data for income vs expense
  const incExpPie = [
    { name: "Income", value: totalIncome },
    { name: "Expense", value: totalExpense },
  ]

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

  // insight cards config
  const insightCards = [
    {
      title: "🔥 Highest Spending",
      value: highestCategory || "No data",
      valueColor: "#ef4444",
      subtitle: highestAmount > 0 ? formatMoney(highestAmount) + " total" : null,
    },
    {
      title: "💰 Savings Rate",
      value: savingsRate + "%",
      valueColor: savingsRate >= 20 ? "#10b981" : "#ef4444",
      subtitle: formatMoney(totalIncome - totalExpense) + " saved",
    },
    {
      title: "📊 Total Transactions",
      value: String(transactions.length),
      valueColor: theme.palette.text.primary,
      subtitle: "across " + months.length + " month" + (months.length !== 1 ? "s" : ""),
    },
  ]

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h1">Insights</Typography>
      </Box>

      {/* Top insight cards */}
      <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
        {insightCards.map(function (card) {
          return (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={card.title}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  border: 1,
                  borderColor: "divider",
                  transition: "all 0.3s",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: isDark
                      ? "0 8px 25px rgba(0,0,0,0.3)"
                      : "0 8px 25px rgba(0,0,0,0.08)",
                  },
                }}
              >
                <Typography
                  variant="subtitle2"
                  sx={{
                    color: "text.secondary",
                    mb: 1.5,
                  }}
                >
                  {card.title}
                </Typography>
                <Typography
                  sx={{
                    fontSize: "24px",
                    fontWeight: 700,
                    color: card.valueColor,
                  }}
                >
                  {card.value}
                </Typography>
                {card.subtitle && (
                  <Typography
                    sx={{ mt: 1, fontSize: "14px", color: "text.secondary" }}
                  >
                    {card.subtitle}
                  </Typography>
                )}
              </Paper>
            </Grid>
          )
        })}
      </Grid>

      {/* Observation card */}
      <Paper
        elevation={0}
        sx={{ p: 3, border: 1, borderColor: "divider", mb: 2.5 }}
      >
        <Typography variant="h3" sx={{ mb: 2 }}>
          🧠 Smart Observation
        </Typography>
        <Box
          sx={{
            p: 2,
            borderRadius: "12px",
            fontSize: "16px",
            fontWeight: 500,
            lineHeight: 1.6,
            bgcolor: isWarning
              ? (isDark ? "#2a1515" : "#fef2f2")
              : (isDark ? "#0f2918" : "#f0fdf4"),
            color: isWarning
              ? (isDark ? "#f87171" : "#ef4444")
              : (isDark ? "#34d399" : "#0d9e4f"),
          }}
        >
          {observation}
        </Box>
      </Paper>

      {/* Charts */}
      <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
        {/* Category spending bar chart */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={0} sx={{ p: 3, border: 1, borderColor: "divider" }}>
            <Typography variant="h3" sx={{ mb: 2.5 }}>
              📊 Spending by Category
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={categoryBarData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
                <XAxis type="number" tick={{ fontSize: 12, fill: theme.palette.text.secondary }} />
                <YAxis dataKey="category" type="category" tick={{ fontSize: 12, fill: theme.palette.text.secondary }} width={100} />
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={function (val) { return formatMoney(val) }}
                />
                <Bar dataKey="amount" fill="#6c5ce7" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Income vs Expense pie */}
        <Grid size={{ xs: 12, md: 6 }}>
          <Paper elevation={0} sx={{ p: 3, border: 1, borderColor: "divider" }}>
            <Typography variant="h3" sx={{ mb: 2.5 }}>
              🥧 Income vs Expense
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={incExpPie}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={3}
                  label={function (entry) { return entry.name + ": " + formatMoney(entry.value) }}
                >
                  <Cell fill="#00b894" />
                  <Cell fill="#e17055" />
                </Pie>
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={function (val) { return formatMoney(val) }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Monthly comparison */}
      <Paper elevation={0} sx={{ p: 3, border: 1, borderColor: "divider" }}>
        <Typography variant="h3" sx={{ mb: 2.5 }}>
          📅 Monthly Breakdown
        </Typography>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyBarData}>
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} />
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: theme.palette.text.secondary }} />
            <YAxis tick={{ fontSize: 12, fill: theme.palette.text.secondary }} />
            <Tooltip
              contentStyle={tooltipStyle}
              formatter={function (val) { return formatMoney(val) }}
            />
            <Legend />
            <Bar dataKey="Income" fill="#00b894" radius={[6, 6, 0, 0]} />
            <Bar dataKey="Expense" fill="#e17055" radius={[6, 6, 0, 0]} />
            <Bar dataKey="Savings" fill="#6c5ce7" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Paper>
    </Box>
  )
}

export default Insights