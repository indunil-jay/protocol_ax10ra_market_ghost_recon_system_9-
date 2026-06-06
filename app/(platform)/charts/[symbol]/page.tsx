import type { Metadata } from "next";
import { ChartPage } from "@/presentation/charts/components/ChartPage";

interface Props {
  params: Promise<{ symbol: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { symbol } = await params;
  const base = symbol.replace(/USDT$|PERP$|USD$/i, "").toUpperCase();
  return {
    title: `${base}/USDT Chart — CryptoAnalyzer`,
    description: `Live ${base} price chart with candlesticks, volume, and real-time updates.`,
  };
}

export default async function ChartSymbolPage({ params }: Props) {
  const { symbol } = await params;
  return (
    <div className="h-[calc(100vh-4rem)]">
      <ChartPage symbol={symbol.toUpperCase()} />
    </div>
  );
}
