import type { Metadata } from "next";
import { IndicatorsListPage } from "@/presentation/learn/components/IndicatorsListPage";

export const metadata: Metadata = {
  title: "Technical Indicators — Learn | CryptoAnalyzer",
  description:
    "In-depth guides for RSI, MACD, EMA, Bollinger Bands, ATR, and more. Learn formulas, interpretation, entry/exit strategies, and risk management.",
};

export default function IndicatorsPage() {
  return <IndicatorsListPage />;
}
