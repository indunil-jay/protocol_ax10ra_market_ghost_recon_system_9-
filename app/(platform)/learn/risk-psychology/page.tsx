import type { Metadata } from "next";
import { RiskPsychologyPage } from "@/presentation/learn/components/RiskPsychologyPage";

export const metadata: Metadata = {
  title: "Risk & Trading Psychology — Learn | CryptoAnalyzer",
  description:
    "Risk rules, psychology traps, pro hacks, and key formulas. Master your mind and risk to join the top 10% of traders.",
};

export default function RiskPsychologyRoute() {
  return <RiskPsychologyPage />;
}
