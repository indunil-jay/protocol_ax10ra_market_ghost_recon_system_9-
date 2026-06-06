import type { Metadata } from "next";
import { TradingSetupsPage } from "@/presentation/learn/components/TradingSetupsPage";

export const metadata: Metadata = {
  title: "Trading Setups — Learn | CryptoAnalyzer",
  description:
    "Complete trading setups with entry rules, stop placement, targets, and pro tips. Breakout, pullback, reversal, and liquidity setups.",
};

export default function SetupsPage() {
  return <TradingSetupsPage />;
}
