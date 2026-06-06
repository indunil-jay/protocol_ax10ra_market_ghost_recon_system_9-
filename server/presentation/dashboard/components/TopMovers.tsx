"use client";

import { useMemo, useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/shared/components/ui/card";
import { Skeleton } from "@/presentation/shared/components/ui/skeleton";
import { useTopMovers } from "@/presentation/dashboard/hooks/useTopMovers";
import { formatPrice, formatPercent } from "@/application/shared/formatters";
import { cn } from "@/lib/utils";
import { TrendingUp, TrendingDown } from "lucide-react";
import type { CoinSummary } from "@/domain/market/market.types";
import { useMarketStore } from "@/presentation/store/market.store";
import { useBinanceTicker } from "@/presentation/hooks/useBinanceTicker";
import { useLiveTickers } from "@/presentation/hooks/useLiveTickers";

function MoverRow({ coin, type }: { coin: CoinSummary; type: "gainer" | "loser" }) {
  const isGainer = type === "gainer";
  const symbol = `${coin.symbol}USDT`;
  const ticker = useMarketStore((s) => s.tickers[symbol]);
  const livePrice = ticker?.price ?? coin.currentPrice;
  const liveChangePercent = ticker?.priceChangePercent ?? coin.priceChangePercent24h;

  const [flashKey, setFlashKey] = useState(0);
  const [flashClass, setFlashClass] = useState("");
  const prevRef = useRef(livePrice);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (prevRef.current === livePrice) return;
    const dir = livePrice > prevRef.current ? "price-flash-up" : "price-flash-down";
    prevRef.current = livePrice;
    if (timerRef.current) clearTimeout(timerRef.current);
    setFlashKey((k) => k + 1);
    setFlashClass(dir);
    timerRef.current = setTimeout(() => setFlashClass(""), 560);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [livePrice]);

  return (
    <Link
      href={`/charts/${symbol}`}
      className="flex items-center gap-3 py-2 px-2 rounded-md hover:bg-muted/30 transition-colors group"
    >
      <Image
        src={coin.image}
        alt={coin.name}
        width={24}
        height={24}
        className="rounded-full shrink-0"
        unoptimized
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold truncate group-hover:text-primary transition-colors">
          {coin.symbol}
        </p>
        <p className="text-xs text-muted-foreground truncate">{coin.name}</p>
      </div>
      <div className="text-right shrink-0">
        <p className="text-sm font-mono font-medium">
          <span key={flashKey} className={cn("inline-block px-0.5 rounded", flashClass)}>
            {formatPrice(livePrice)}
          </span>
        </p>
        <p className={cn("text-xs font-semibold flex items-center justify-end gap-0.5", isGainer ? "price-up" : "price-down")}>
          {isGainer ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {formatPercent(liveChangePercent)}
        </p>
      </div>
    </Link>
  );
}

function MoverSkeleton() {
  return (
    <div className="flex items-center gap-3 py-2 px-2">
      <Skeleton className="w-6 h-6 rounded-full shrink-0" />
      <div className="flex-1 space-y-1">
        <Skeleton className="h-3.5 w-12" />
        <Skeleton className="h-3 w-20" />
      </div>
      <div className="space-y-1 text-right">
        <Skeleton className="h-3.5 w-16" />
        <Skeleton className="h-3 w-12" />
      </div>
    </div>
  );
}

export function TopMovers() {
  const { data, isLoading } = useTopMovers();

  // Subscribe to live prices for all movers
  const moverSymbols = useMemo(() => {
    const all = [...(data?.gainers ?? []), ...(data?.losers ?? [])];
    return all.map((c) => `${c.symbol}USDT`);
  }, [data]);
  useLiveTickers(moverSymbols, 3000);
  useBinanceTicker(moverSymbols);

  return (
    <div className="grid grid-cols-2 gap-4">
      {/* Gainers */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <TrendingUp className="w-4 h-4 price-up" />
            <span className="price-up">Top Gainers</span>
            <span className="text-xs text-muted-foreground font-normal ml-auto">24h</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4 divide-y divide-border/50">
          {isLoading
            ? Array.from({ length: 5 }).map((_, i) => <MoverSkeleton key={i} />)
            : (data?.gainers ?? []).slice(0, 5).map((coin) => (
                <MoverRow key={coin.id} coin={coin} type="gainer" />
              ))}
        </CardContent>
      </Card>

      {/* Losers */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-2 pt-4 px-4">
          <CardTitle className="text-sm font-semibold flex items-center gap-2">
            <TrendingDown className="w-4 h-4 price-down" />
            <span className="price-down">Top Losers</span>
            <span className="text-xs text-muted-foreground font-normal ml-auto">24h</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="px-4 pb-4 divide-y divide-border/50">
          {isLoading
            ? Array.from({ length: 5 }).map((_, i) => <MoverSkeleton key={i} />)
            : (data?.losers ?? []).slice(0, 5).map((coin) => (
                <MoverRow key={coin.id} coin={coin} type="loser" />
              ))}
        </CardContent>
      </Card>
    </div>
  );
}
