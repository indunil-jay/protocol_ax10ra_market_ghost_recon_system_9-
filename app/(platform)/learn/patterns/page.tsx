import type { Metadata } from "next";
import { PatternsListPage } from "@/presentation/learn/components/PatternsListPage";

export const metadata: Metadata = {
  title: "Chart Patterns — Learn | CryptoAnalyzer",
  description: "Complete guide to candlestick, chart, harmonic, and price action patterns with SVG diagrams.",
};

export default function PatternsPage() {
  return <PatternsListPage />;
}
