import React, { useState, useMemo, useEffect, createContext } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { ThemeProvider, CssBaseline } from "@mui/material"
import { buildTheme } from "./theme"
import MainLayout from "./layout/MainLayout"
import Dashboard from "./pages/Dashboard"
import Transactions from "./pages/Transactions"
import Insights from "./pages/Insights"

// context so any child can toggle the theme
export const ColorModeContext = createContext({
  toggleColorMode: function () {},
  mode: "light",
})

function App() {
  const [mode, setMode] = useState(function () {
    const saved = localStorage.getItem("theme")
    return saved === "dark" ? "dark" : "light"
  })

  useEffect(function () {
    localStorage.setItem("theme", mode)
  }, [mode])

  const colorMode = useMemo(function () {
    return {
      toggleColorMode: function () {
        setMode(function (prev) {
          return prev === "light" ? "dark" : "light"
        })
      },
      mode: mode,
    }
  }, [mode])

  const theme = useMemo(function () {
    return buildTheme(mode)
  }, [mode])

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="transactions" element={<Transactions />} />
              <Route path="insights" element={<Insights />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </ColorModeContext.Provider>
  )
}

export default App