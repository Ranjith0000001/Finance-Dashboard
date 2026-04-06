import React, { useState, useContext } from "react"
import { Outlet, useLocation, useNavigate } from "react-router-dom"
import { useDispatch, useSelector } from "react-redux"
import { setRole } from "../store/roleSlice"
import { ColorModeContext } from "../App"
import {
  AppBar,
  Box,
  CssBaseline,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useTheme,
  useMediaQuery,
  ButtonGroup,
  Button,
  Divider,
  Backdrop,
} from "@mui/material"
import MenuIcon from "@mui/icons-material/Menu"
import DashboardIcon from "@mui/icons-material/Dashboard"
import ReceiptLongIcon from "@mui/icons-material/ReceiptLong"
import InsightsIcon from "@mui/icons-material/Insights"
import LightModeIcon from "@mui/icons-material/LightMode"
import DarkModeIcon from "@mui/icons-material/DarkMode"

const DRAWER_WIDTH = 260

const navItems = [
  { label: "Dashboard", path: "/", icon: DashboardIcon },
  { label: "Transactions", path: "/transactions", icon: ReceiptLongIcon },
  { label: "Insights", path: "/insights", icon: InsightsIcon },
]

function MainLayout() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down("md"))
  const [mobileOpen, setMobileOpen] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const role = useSelector(function (state) { return state.role })
  const colorMode = useContext(ColorModeContext)
  const isDark = theme.palette.mode === "dark"

  function getPageTitle() {
    const path = location.pathname
    if (path === "/") return "Dashboard"
    if (path === "/transactions") return "Transactions"
    if (path === "/insights") return "Insights"
    return "Dashboard"
  }

  function handleDrawerToggle() {
    setMobileOpen(!mobileOpen)
  }

  function handleNavClick(path) {
    navigate(path)
    if (isMobile) setMobileOpen(false)
  }

  function isActive(path) {
    if (path === "/" && location.pathname === "/") return true
    if (path !== "/" && location.pathname === path) return true
    return false
  }

  // Sidebar content shared between permanent & temporary drawers
  const drawerContent = (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
      {/* Logo */}
      <Box sx={{ px: 3, pt: 2.5, pb: 3.5, display: "flex", alignItems: "center", gap: 1.2 }}>
        <Typography variant="h6" sx={{ fontSize: "24px" }}>💰</Typography>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            fontSize: "20px",
            color: "primary.main",
          }}
        >
          FinTrack
        </Typography>
      </Box>

      {/* Nav links */}
      <List sx={{ flex: 1, px: 0 }}>
        {navItems.map(function (item) {
          const active = isActive(item.path)
          const Icon = item.icon
          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                onClick={function () { handleNavClick(item.path) }}
                sx={{
                  mx: 1.5,
                  mr: 1.5,
                  borderRadius: "0 24px 24px 0",
                  ml: 0,
                  py: 1.4,
                  px: 3,
                  transition: "all 0.2s",
                  ...(active
                    ? {
                        background: "linear-gradient(135deg, #6c5ce7, #a78bfa)",
                        color: "#fff",
                        boxShadow: "0 4px 15px rgba(108, 92, 231, 0.3)",
                        "&:hover": {
                          background: "linear-gradient(135deg, #6c5ce7, #a78bfa)",
                        },
                      }
                    : {
                        color: "text.secondary",
                        "&:hover": {
                          bgcolor: isDark ? "rgba(167, 139, 250, 0.08)" : "#f1f0ff",
                          color: isDark ? "primary.light" : "primary.main",
                        },
                      }),
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 36,
                    color: active ? "#fff" : "inherit",
                  }}
                >
                  <Icon fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: "15px",
                    fontWeight: 500,
                  }}
                />
              </ListItemButton>
            </ListItem>
          )
        })}
      </List>

      {/* Role toggle at bottom */}
      <Divider />
      <Box sx={{ p: 2 }}>
        <ButtonGroup
          fullWidth
          sx={{
            bgcolor: isDark ? "#16162b" : "#f1f5f9",
            borderRadius: "10px",
            p: 0.5,
            "& .MuiButtonGroup-grouped": {
              border: "none !important",
              borderRadius: "8px !important",
              minWidth: 0,
            },
          }}
        >
          <Button
            size="small"
            onClick={function () { dispatch(setRole("admin")) }}
            sx={{
              fontSize: "12px",
              fontWeight: 600,
              py: 1,
              transition: "all 0.2s",
              ...(role === "admin"
                ? {
                    bgcolor: "primary.main",
                    color: "#fff",
                    boxShadow: "0 2px 8px rgba(108, 92, 231, 0.3)",
                    "&:hover": { bgcolor: "primary.main" },
                  }
                : {
                    bgcolor: "transparent",
                    color: "text.secondary",
                  }),
            }}
          >
            Admin
          </Button>
          <Button
            size="small"
            onClick={function () { dispatch(setRole("assistant")) }}
            sx={{
              fontSize: "12px",
              fontWeight: 600,
              py: 1,
              transition: "all 0.2s",
              ...(role === "assistant"
                ? {
                    bgcolor: "primary.main",
                    color: "#fff",
                    boxShadow: "0 2px 8px rgba(108, 92, 231, 0.3)",
                    "&:hover": { bgcolor: "primary.main" },
                  }
                : {
                    bgcolor: "transparent",
                    color: "text.secondary",
                  }),
            }}
          >
            Assistant
          </Button>
        </ButtonGroup>
      </Box>
    </Box>
  )

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <CssBaseline />

      {/* AppBar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { md: "calc(100% - " + DRAWER_WIDTH + "px)" },
          ml: { md: DRAWER_WIDTH + "px" },
          bgcolor: "background.paper",
          borderBottom: 1,
          borderColor: "divider",
          color: "text.primary",
        }}
      >
        <Toolbar sx={{ px: { xs: 2, sm: 3.5 } }}>
          {isMobile && (
            <IconButton
              edge="start"
              onClick={handleDrawerToggle}
              sx={{
                mr: 1.5,
                width: 40,
                height: 40,
                borderRadius: "12px",
                border: 1,
                borderColor: "divider",
                bgcolor: isDark ? "#16162b" : "#f8f9fa",
              }}
            >
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="h2" sx={{ flexGrow: 1 }}>
            {getPageTitle()}
          </Typography>
          <IconButton
            onClick={colorMode.toggleColorMode}
            title="Toggle theme"
            sx={{
              width: 40,
              height: 40,
              borderRadius: "12px",
              border: 1,
              borderColor: "divider",
              bgcolor: isDark ? "#16162b" : "#f8f9fa",
              transition: "all 0.2s",
              "&:hover": {
                transform: "scale(1.05)",
                boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
              },
            }}
          >
            {isDark ? <LightModeIcon fontSize="small" /> : <DarkModeIcon fontSize="small" />}
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Mobile drawer */}
      {isMobile && (
        <>
          <Backdrop
            open={mobileOpen}
            onClick={handleDrawerToggle}
            sx={{ zIndex: theme.zIndex.drawer - 1 }}
          />
          <Drawer
            variant="temporary"
            open={mobileOpen}
            onClose={handleDrawerToggle}
            ModalProps={{ keepMounted: true }}
            sx={{
              "& .MuiDrawer-paper": {
                width: DRAWER_WIDTH,
                bgcolor: "background.paper",
                borderRight: 1,
                borderColor: "divider",
              },
            }}
          >
            {drawerContent}
          </Drawer>
        </>
      )}

      {/* Desktop permanent drawer */}
      {!isMobile && (
        <Drawer
          variant="permanent"
          sx={{
            width: DRAWER_WIDTH,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: DRAWER_WIDTH,
              bgcolor: "background.paper",
              borderRight: 1,
              borderColor: "divider",
            },
          }}
          open
        >
          {drawerContent}
        </Drawer>
      )}

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: "calc(100% - " + DRAWER_WIDTH + "px)" },
          mt: "64px",
          p: { xs: 2, sm: 3.5 },
          minHeight: "calc(100vh - 64px)",
        }}
      >
        <Outlet />
      </Box>
    </Box>
  )
}

export default MainLayout