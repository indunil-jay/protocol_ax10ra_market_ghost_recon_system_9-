"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { formatPrice, formatPercent } from "@/application/shared/formatters";
import type { ApiResponse } from "@/application/shared/api.types";
import type { CoinSummary } from "@/domain/market/market.types";
import { TrendingUp, TrendingDown } from "lucide-react";

interface CoinsApiResponse extends ApiResponse<CoinSummary[]> {}

async function fetchTopCoins(): Promise<CoinSummary[]> {
  const res = await fetch("/api/market/coins?per_page=20", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch ticker data");
  const json: CoinsApiResponse = await res.json();
  return json.data;
}

function TickerItem({ coin }: { coin: CoinSummary }) {
  const isPositive = coin.priceChangePercent24h >= 0;
  return (
    <Link
      href={`/charts/${coin.symbol}USDT`}
      className="flex items-center gap-2 px-4 py-1 hover:bg-muted/30 rounded transition-colors shrink-0"
    >
      <Image
        src={coin.image}
        alt={coin.name}
        width={16}
        height={16}
        className="rounded-full"
        unoptimized
      />
      <span className="text-xs font-medium text-foreground">{coin.symbol}</span>
      <span className="text-xs font-mono text-foreground">{formatPrice(coin.currentPrice)}</span>
      <span
        className={cn(
          "text-xs font-medium flex items-center gap-0.5",
          isPositive ? "price-up" : "price-down"
        )}
      >
        {isPositive ? (
          <TrendingUp className="w-3 h-3" />
        ) : (
          <TrendingDown className="w-3 h-3" />
        )}
        {formatPercent(coin.priceChangePercent24h)}
      </span>
    </Link>
  );
}

export function MarketTickerStrip() {
  const { data: coins = [] } = useQuery<CoinSummary[]>({
    queryKey: ["ticker-strip"],
    queryFn: fetchTopCoins,
    staleTime: 30_000,
    refetchInterval: 30_000,
  });

  if (coins.length === 0) {
    return (
      <div className="h-8 bg-sidebar border-b border-border flex items-center px-4">
        <div className="h-3 w-64 bg-muted animate-pulse rounded" />
      </div>
    );
  }

  // Duplicate the array so the CSS marquee has content to seamlessly loop
  const doubled = [...coins, ...coins];

  return (
    <div className="h-8 bg-sidebar border-b border-border overflow-hidden relative">
      <div className="flex items-center h-full ticker-scroll">
        {doubled.map((coin, i) => (
          <TickerItem key={`${coin.id}-${i}`} coin={coin} />
        ))}
      </div>
    </div>
  );
}
