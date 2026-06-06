"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/presentation/store/ui.store";
import { useWatchlistStore } from "@/presentation/store/watchlist.store";
import { ScrollArea } from "@/presentation/shared/components/ui/scroll-area";
import {
  LayoutDashboard,
  BookOpen,
  Cpu,
  Newspaper,
  ScanSearch,
  Wallet,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  TrendingUp,
  Star,
  Layers,
  Target,
  ClipboardList,
  Brain,
  BarChart2,
  ShieldCheck,
} from "lucide-react";

// ── Types ───────────────────────────────────────────────────────────────────────

interface NavLeaf {
  href: string;
  label: string;
  icon: React.ElementType;
}

interface NavGroup {
  key: string;
  label: string;
  icon: React.ElementType;
  children: NavLeaf[];
}

interface NavFlat {
  href: string;
  label: string;
  icon: React.ElementType;
  group: string;
}

// ── Nav config ──────────────────────────────────────────────────────────────────

const FLAT_NAV: NavFlat[] = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, group: "trading" },
  { href: "/analysis", label: "AI Analysis", icon: Cpu, group: "trading" },
  { href: "/scanner", label: "Market Scanner", icon: ScanSearch, group: "trading" },
  { href: "/news", label: "News", icon: Newspaper, group: "data" },
  { href: "/portfolio", label: "Portfolio", icon: Wallet, group: "data" },
];

const LEARN_GROUP: NavGroup = {
  key: "learn",
  label: "Learn",
  icon: BookOpen,
  children: [
    { href: "/learn/indicators", label: "Indicators", icon: BarChart2 },
    { href: "/learn/patterns", label: "Chart Patterns", icon: Layers },
    { href: "/learn/setups", label: "Trading Setups", icon: Target },
    { href: "/learn/entry-checklist", label: "Entry Checklist", icon: ClipboardList },
    { href: "/learn/risk-psychology", label: "Risk & Psychology", icon: Brain },
    { href: "/learn/risk-management", label: "Risk Management", icon: ShieldCheck },
  ],
};

const SECTION_LABELS: Record<string, string> = {
  trading: "Trading",
  data: "Data",
};

// ── Component ───────────────────────────────────────────────────────────────────

export function PlatformSidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useUIStore();
  const { symbols } = useWatchlistStore();

  const isLearnActive = pathname.startsWith("/learn");
  const [learnOpen, setLearnOpen] = useState(isLearnActive);

  const tradingItems = FLAT_NAV.filter((i) => i.group === "trading");
  const dataItems = FLAT_NAV.filter((i) => i.group === "data");

  function isActive(href: string) {
    if (href === "/dashboard") return pathname === "/dashboard" || pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <aside
      className={cn(
        "relative flex flex-col h-screen bg-sidebar border-r border-sidebar-border transition-all duration-300 shrink-0",
        sidebarCollapsed ? "w-16" : "w-60"
      )}
    >
      {/* Logo */}
      <div
        className={cn(
          "flex items-center h-14 px-4 border-b border-sidebar-border shrink-0",
          sidebarCollapsed && "justify-center"
        )}
      >
        <TrendingUp className="w-5 h-5 text-primary shrink-0" />
        {!sidebarCollapsed && (
          <span className="ml-2 font-bold text-sm text-sidebar-foreground tracking-tight">
            CryptoAnalyzer
          </span>
        )}
      </div>

      {/* Navigation */}
      <ScrollArea className="flex-1 py-3">
        <nav className="px-2 space-y-5">

          {/* Trading group */}
          <NavSection label="Trading" collapsed={sidebarCollapsed}>
            {tradingItems.map(({ href, label, icon: Icon }) => (
              <NavItem
                key={href}
                href={href}
                label={label}
                icon={Icon}
                active={isActive(href)}
                collapsed={sidebarCollapsed}
              />
            ))}
          </NavSection>

          {/* Learn group — collapsible */}
          <div>
            {!sidebarCollapsed && (
              <p className="px-2 mb-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
                Learn
              </p>
            )}

            {sidebarCollapsed ? (
              // Icon-only mode: show each child as icon link
              <ul className="space-y-0.5">
                {LEARN_GROUP.children.map(({ href, label, icon: Icon }) => (
                  <li key={href}>
                    <Link
                      href={href}
                      title={label}
                      className={cn(
                        "flex items-center justify-center rounded-md px-2 py-2 transition-colors",
                        isActive(href)
                          ? "bg-sidebar-accent text-sidebar-primary"
                          : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                      )}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              // Expanded mode: collapsible sub-group
              <div>
                <button
                  onClick={() => setLearnOpen((o) => !o)}
                  className={cn(
                    "w-full flex items-center gap-3 rounded-md px-2 py-2 text-sm font-medium transition-colors",
                    isLearnActive
                      ? "bg-sidebar-accent text-sidebar-primary"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <BookOpen className="w-4 h-4 shrink-0" />
                  <span className="flex-1 text-left">Learn</span>
                  <ChevronDown
                    className={cn(
                      "w-3.5 h-3.5 shrink-0 transition-transform duration-200",
                      learnOpen && "rotate-180"
                    )}
                  />
                </button>

                {learnOpen && (
                  <ul className="mt-0.5 ml-3 pl-3 border-l border-sidebar-border space-y-0.5">
                    {LEARN_GROUP.children.map(({ href, label, icon: Icon }) => (
                      <li key={href}>
                        <Link
                          href={href}
                          className={cn(
                            "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-sm transition-colors",
                            isActive(href)
                              ? "bg-sidebar-accent text-sidebar-primary font-medium"
                              : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                          )}
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span>{label}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Data group */}
          <NavSection label="Data" collapsed={sidebarCollapsed}>
            {dataItems.map(({ href, label, icon: Icon }) => (
              <NavItem
                key={href}
                href={href}
                label={label}
                icon={Icon}
                active={isActive(href)}
                collapsed={sidebarCollapsed}
              />
            ))}
          </NavSection>
        </nav>

        {/* Watchlist */}
        {!sidebarCollapsed && symbols.length > 0 && (
          <div className="mt-5 px-2">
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
                    <span className="text-muted-foreground/60">USDT</span>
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

// ── Sub-components ──────────────────────────────────────────────────────────────

function NavSection({
  label,
  collapsed,
  children,
}: {
  label: string;
  collapsed: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      {!collapsed && (
        <p className="px-2 mb-1 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          {label}
        </p>
      )}
      <ul className="space-y-0.5">{children}</ul>
    </div>
  );
}

function NavItem({
  href,
  label,
  icon: Icon,
  active,
  collapsed,
}: {
  href: string;
  label: string;
  icon: React.ElementType;
  active: boolean;
  collapsed: boolean;
}) {
  return (
    <li>
      <Link
        href={href}
        title={collapsed ? label : undefined}
        className={cn(
          "flex items-center gap-3 rounded-md px-2 py-2 text-sm font-medium transition-colors",
          active
            ? "bg-sidebar-accent text-sidebar-primary"
            : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
          collapsed && "justify-center"
        )}
      >
        <Icon className="w-4 h-4 shrink-0" />
        {!collapsed && <span>{label}</span>}
      </Link>
    </li>
  );
}
