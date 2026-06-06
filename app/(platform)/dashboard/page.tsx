import type { Metadata } from "next";
import { MarketOverviewCards } from "@/presentation/dashboard/components/MarketOverviewCards";
import { FearGreedWidget } from "@/presentation/dashboard/components/FearGreedWidget";
import { TopMovers } from "@/presentation/dashboard/components/TopMovers";
import { MarketTable } from "@/presentation/dashboard/components/MarketTable";
import { WatchlistWidget } from "@/presentation/dashboard/components/WatchlistWidget";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Live global crypto market overview, Fear & Greed Index, top movers, and market data.",
};

export default function DashboardPage() {
  return (
    <div className="p-6 space-y-6 max-w-screen-2xl mx-auto">
      {/* Row 1: 4 market overview stat cards */}
      <section>
        <MarketOverviewCards />
      </section>

      {/* Row 2: Fear & Greed gauge + Watchlist */}
      <section className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4">
        <FearGreedWidget />
        <WatchlistWidget />
      </section>

      {/* Row 3: Top Gainers & Losers */}
      <section>
        <TopMovers />
      </section>

      {/* Row 4: Full market table */}
      <section>
        <MarketTable />
      </section>
    </div>
  );
}
