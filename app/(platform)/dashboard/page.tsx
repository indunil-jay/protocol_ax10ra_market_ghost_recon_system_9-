import type { Metadata } from "next";
import { FuturesTable } from "@/presentation/dashboard/components/FuturesTable";

export const metadata: Metadata = {
  title: "Dashboard — Futures Markets",
  description: "Live Binance & Bybit futures market overview with real-time prices, funding rates and open interest.",
};

export default function DashboardPage() {
  return (
    <div className="p-6 max-w-screen-2xl mx-auto">
      <FuturesTable />
    </div>
  );
}
