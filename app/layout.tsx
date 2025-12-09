'use client'
import { ReactNode, useState  } from "react";
import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import Link from "next/link";
import ResponsiveAppBar from "./components/ResponsiveAppBar";
import TemporaryDrawer from "./components/TemporaryDrawer";
export default function AdminLayout({ children }: { children: ReactNode }) {
    const [drawerOpen, setDrawerOpen] = useState(false);
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          {/* Navbar */}
          <ResponsiveAppBar onMenuClick={() => setDrawerOpen(true)} />

          {/* Sidebar controlado desde el layout */}
          <TemporaryDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

          {/* Contenido */}
          <main>{children}</main>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
