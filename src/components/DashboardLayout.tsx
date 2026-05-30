import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { Monogram, Wordmark } from "./Brand";
import { cn } from "@/utils/cn";
import {
  LayoutDashboard,
  TrendingUp,
  BarChart3,
  BookOpen,
  Settings,
  LogOut,
  ChevronLeft,
  Bell,
  Search,
  Menu,
  X,
} from "lucide-react";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/signals", label: "Signals", icon: TrendingUp },
  { to: "/market", label: "Market", icon: BarChart3 },
  { to: "/academy", label: "Academy", icon: BookOpen },
  { to: "/settings", label: "Settings", icon: Settings },
];

export function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex bg-bg">
      {/* Sidebar desktop */}
      <aside
        className={cn(
          "hidden lg:flex flex-col sticky top-0 h-screen border-r border-border bg-surface/40 backdrop-blur-xl transition-all duration-300",
          collapsed ? "w-[76px]" : "w-64"
        )}
      >
        <div className="px-5 h-16 flex items-center border-b border-border">
          {collapsed ? (
            <Monogram size={28} />
          ) : (
            <Wordmark />
          )}
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "relative flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group",
                    isActive
                      ? "bg-gold/10 text-gold"
                      : "text-text-2 hover:text-text hover:bg-surface-active"
                  )
                }
              >
                {({ isActive }) => (
                  <>
                    {isActive && (
                      <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r bg-gold" />
                    )}
                    <Icon className="h-5 w-5 flex-shrink-0" />
                    {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
        <div className="p-3 border-t border-border space-y-1">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-lg text-text-2 hover:bg-surface-active hover:text-red transition-all"
          >
            <LogOut className="h-5 w-5 flex-shrink-0" />
            {!collapsed && <span className="text-sm font-medium">Exit Vault</span>}
          </button>
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="flex items-center justify-center w-full py-2 rounded-lg text-text-2 hover:bg-surface-active transition-colors"
            aria-label={collapsed ? "Expand" : "Collapse"}
          >
            <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
          </button>
        </div>
      </aside>

      {/* Mobile nav */}
      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-bg/70 backdrop-blur-xl border-b border-border">
          <div className="flex items-center justify-between px-4 lg:px-8 h-16 gap-4">
            <div className="flex items-center gap-3 lg:hidden">
              <button
                onClick={() => setMobileOpen(true)}
                className="p-2 rounded-lg hover:bg-surface-active text-text"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <Wordmark />
            </div>
            <div className="hidden md:flex flex-1 max-w-md">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-2" />
                <input
                  type="text"
                  placeholder="Search signals, analyses, markets..."
                  className="w-full h-10 pl-10 pr-4 bg-surface border border-border rounded-md text-sm text-text placeholder:text-text-muted focus:outline-none focus:border-gold/60"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                className="relative p-2 rounded-lg hover:bg-surface-active text-text-2 hover:text-text transition-colors"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-gold" />
              </button>
              <div className="hidden sm:flex items-center gap-3 pl-2 ml-2 border-l border-border">
                <div className="h-8 w-8 rounded-full bg-gold/15 border border-gold/30 flex items-center justify-center text-gold font-display font-bold text-sm">
                  IM
                </div>
                <div className="hidden md:block">
                  <div className="text-sm font-medium text-text leading-tight">Ikbal Malik</div>
                  <div className="text-[10px] uppercase tracking-widest text-gold">Architect</div>
                </div>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 lg:p-8 pb-24 lg:pb-8">
          <Outlet />
        </main>
      </div>

      {/* Mobile bottom nav */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 bg-surface/95 backdrop-blur-xl border-t border-border z-40">
        <div className="grid grid-cols-5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  cn(
                    "flex flex-col items-center gap-1 py-2.5 text-[10px] uppercase tracking-widest transition-colors",
                    isActive ? "text-gold" : "text-text-2"
                  )
                }
              >
                <Icon className="h-5 w-5" />
                {item.label}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  if (!open) return null;
  return (
    <div className="lg:hidden fixed inset-0 z-50">
      <div className="absolute inset-0 bg-bg/80 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute left-0 top-0 bottom-0 w-72 bg-surface border-r border-border flex flex-col">
        <div className="h-16 flex items-center justify-between px-5 border-b border-border">
          <Wordmark />
          <button onClick={onClose} className="p-2 rounded-lg hover:bg-surface-active" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="p-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 px-3 py-3 rounded-lg",
                    isActive ? "bg-gold/10 text-gold" : "text-text-2 hover:bg-surface-active hover:text-text"
                  )
                }
              >
                <Icon className="h-5 w-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
