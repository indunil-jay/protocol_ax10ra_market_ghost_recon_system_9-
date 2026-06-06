import type { Metadata } from "next";
import { RiskManagementPage } from "@/presentation/learn/components/RiskManagementPage";

export const metadata: Metadata = {
  title: "Risk Management — Learn | CryptoAnalyzer",
  description:
    "Core risk management rules every trader must follow: position sizing, stop loss, daily limits, and key formulas.",
};

export default function RiskManagementRoute() {
  return <RiskManagementPage />;
}
