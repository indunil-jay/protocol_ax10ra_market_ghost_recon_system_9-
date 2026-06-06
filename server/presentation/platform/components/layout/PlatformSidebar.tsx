"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/presentation/store/ui.store";
import { useWatchlistStore } from "@/presentation/store/watchlist.store";
import { ScrollArea } from "@/presentation/shared/components/ui/scroll-area";
import {
  LayoutDashboard,
  LineChart,
  BookOpen,
  Cpu,
  Newspaper,
  ScanSearch,
  Wallet,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  Star,
  Layers,
} from "lucide-react";

// ── Nav config ─────────────────────────────────────────────────────────────────

const NAV_ITEMS = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, group: "main" },
  { href: "/charts/BTCUSDT", label: "Charts", icon: LineChart, group: "main" },
  { href: "/analysis", label: "AI Analysis", icon: Cpu, group: "main" },
  { href: "/scanner", label: "Market Scanner", icon: ScanSearch, group: "main" },
  { href: "/learn/indicators", label: "Indicators", icon: BookOpen, group: "learn" },
  { href: "/learn/patterns", label: "Patterns", icon: Layers, group: "learn" },
  { href: "/news", label: "News", icon: Newspaper, group: "data" },
  { href: "/portfolio", label: "Portfolio", icon: Wallet, group: "data" },
] as const;

const GROUP_LABELS: Record<string, string> = {
  main: "Trading",
  learn: "Learn",
  data: "Data",
};

// ── Component ──────────────────────────────────────────────────────────────────

export function PlatformSidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const { symbols } = useWatchlistStore();

  const groups = Array.from(new Set(NAV_ITEMS.map((i) => i.group)));

  return (
    <aside
      className={cn(
        "relative flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 shrink-0",
        sidebarCollapsed ? "w-16" : "w-56"
      )}
    >
      {/* Logo */}
      <div className={cn("flex items-center h-14 px-4 border-b border-sidebar-border", sidebarCollapsed && "justify-center")}>
        <TrendingUp className="w-6 h-6 text-primary shrink-0" />
        {!sidebarCollapsed && (
          <span className="ml-2 font-bold text-sm text-sidebar-foreground tracking-tight">
            CryptoAnalyzer
          </span>
        )}
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 py-3">
        <nav className="space-y-6 px-2">
          {groups.map((group) => {
            const items = NAV_ITEMS.filter((i) => i.group === group);
            return (
              <div key={group}>
                {!sidebarCollapsed && (
                  <p className="px-2 mb-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                    {GROUP_LABELS[group]}
                  </p>
                )}
                <ul className="space-y-0.5">
                  {items.map(({ href, label, icon: Icon }) => {
                    const active =
                      href === "/dashboard"
                        ? pathname === "/dashboard" || pathname === "/"
                        : pathname.startsWith(href);
                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          className={cn(
                            "flex items-center gap-3 rounded-md px-2 py-2 text-sm font-medium transition-colors",
                            active
                              ? "bg-sidebar-accent text-sidebar-primary"
                              : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
                            sidebarCollapsed && "justify-center px-2"
                          )}
                          title={sidebarCollapsed ? label : undefined}
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          {!sidebarCollapsed && <span>{label}</span>}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </nav>

        {/* Watchlist */}
        {!sidebarCollapsed && (
          <div className="mt-6 px-2">
            <p className="px-2 mb-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground flex items-center gap-1">
              <Star className="w-3 h-3" /> Watchlist
            </p>
            <ul className="space-y-0.5">
              {symbols.slice(0, 8).map((symbol) => (
                <li key={symbol}>
                  <Link
                    href={`/charts/${symbol}`}
                    className={cn(
                      "flex items-center justify-between px-2 py-1.5 rounded-md text-xs font-medium transition-colors",
                      pathname === `/charts/${symbol}`
                        ? "bg-sidebar-accent text-sidebar-primary"
                        : "text-muted-foreground hover:text-sidebar-foreground hover:bg-sidebar-accent"
                    )}
                  >
                    <span>{symbol.replace("USDT", "")}</span>
                    <span className="text-muted-foreground">USDT</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </ScrollArea>

      {/* Collapse toggle */}
      <button
        onClick={toggleSidebar}
        className="absolute -right-3 top-[4.5rem] z-10 flex h-6 w-6 items-center justify-center rounded-full border border-sidebar-border bg-sidebar text-muted-foreground hover:text-foreground transition-colors"
        aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {sidebarCollapsed ? (
          <ChevronRight className="w-3 h-3" />
        ) : (
          <ChevronLeft className="w-3 h-3" />
        )}
      </button>
    </aside>
  );
}
