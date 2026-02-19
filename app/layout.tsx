"use client"
import "./globals.css";
import { AppProviders } from "./providers/AppProviders";
import { Navbar } from "./components/layout/Navbar";
import { useState } from "react";
import { Sidebar } from "./components/layout/Sidebar";
import { Box, Toolbar } from "@mui/material";
import { Outlet } from "@mui/icons-material";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
const [mobileOpen, setMobileOpen] = useState(false);
  
  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };
  return (
    <AppProviders> 
    <html lang="en">
      <body
      >
        <Box sx={{ display: 'flex' }}>
      <Navbar onMenuClick={handleDrawerToggle} />
      <Sidebar open={mobileOpen} onClose={handleDrawerToggle} />
      
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - 240px)` },
          minHeight: '100vh',
          backgroundColor: 'background.default',
        }}
      >
        {children}
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
      </body>
    </html></AppProviders>
  );
}
