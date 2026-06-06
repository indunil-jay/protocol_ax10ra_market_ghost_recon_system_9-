"use client";

import { useState, useEffect, useRef } from "react";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/shared/components/ui/card";
import { Skeleton } from "@/presentation/shared/components/ui/skeleton";
import { ScrollArea } from "@/presentation/shared/components/ui/scroll-area";
import { useWatchlistStore } from "@/presentation/store/watchlist.store";
import { useMarketStore } from "@/presentation/store/market.store";
import { useBinanceTicker } from "@/presentation/hooks/useBinanceTicker";
import { useLiveTickers } from "@/presentation/hooks/useLiveTickers";
import { formatPrice, formatPercent } from "@/application/shared/formatters";
import { cn } from "@/lib/utils";
import type { ApiResponse } from "@/application/shared/api.types";
import type { CoinSummary } from "@/domain/market/market.types";
import { Star, TrendingUp, TrendingDown } from "lucide-react";

// ── Per-row component so hooks can fire per-symbol ────────────────────────────

function WatchlistRow({
  sym,
  coin,
  onRemove,
}: {
  sym: string;
  coin: CoinSummary | undefined;
  onRemove: (sym: string) => void;
}) {
  const ticker = useMarketStore((s) => s.tickers[sym]);
  const livePrice = ticker?.price ?? coin?.currentPrice;
  const liveChangePercent = ticker?.priceChangePercent ?? coin?.priceChangePercent24h ?? 0;
  const isPositive = liveChangePercent >= 0;

  const [flashKey, setFlashKey] = useState(0);
  const [flashClass, setFlashClass] = useState("");
  const prevRef = useRef(livePrice);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (livePrice == null || prevRef.current === livePrice) return;
    const dir = livePrice > (prevRef.current ?? 0) ? "price-flash-up" : "price-flash-down";
    prevRef.current = livePrice;
    if (timerRef.current) clearTimeout(timerRef.current);
    setFlashKey((k) => k + 1);
    setFlashClass(dir);
    timerRef.current = setTimeout(() => setFlashClass(""), 560);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [livePrice]);

  return (
    <li>
      <div className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted/20 transition-colors group">
        {coin?.image ? (
          <Image src={coin.image} alt={coin.name} width={20} height={20} className="rounded-full shrink-0" unoptimized />
        ) : (
          <div className="w-5 h-5 rounded-full bg-muted shrink-0" />
        )}
        <Link href={`/charts/${sym}`} className="flex-1 min-w-0">
          <p className="text-sm font-semibold group-hover:text-primary transition-colors">
            {sym.replace("USDT", "")}
          </p>
          <p className="text-xs text-muted-foreground">{coin?.name ?? "—"}</p>
        </Link>
        <div className="text-right shrink-0">
          <p className="text-sm font-mono font-medium">
            {livePrice != null ? (
              <span key={flashKey} className={cn("inline-block px-0.5 rounded", flashClass)}>
                {formatPrice(livePrice)}
              </span>
            ) : "—"}
          </p>
          {(coin || ticker) && (
            <p className={cn("text-xs font-semibold flex items-center justify-end gap-0.5", isPositive ? "price-up" : "price-down")}>
              {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
              {formatPercent(liveChangePercent)}
            </p>
          )}
        </div>
        <button
          onClick={() => onRemove(sym)}
          className="opacity-0 group-hover:opacity-100 p-1 rounded text-muted-foreground hover:text-destructive transition-all"
          aria-label="Remove from watchlist"
        >
          ×
        </button>
      </div>
    </li>
  );
}

async function fetchWatchlistCoins(symbolsRaw: string[]): Promise<CoinSummary[]> {
  if (!symbolsRaw.length) return [];
  const res = await fetch(`/api/market/coins?per_page=250`);
  if (!res.ok) throw new Error("Failed to fetch watchlist coins");
  const json: ApiResponse<CoinSummary[]> = await res.json();
  const symbolSet = new Set(symbolsRaw.map((s) => s.replace("USDT", "")));
  return json.data.filter((c) => symbolSet.has(c.symbol));
}

export function WatchlistWidget() {
  const { symbols, removeSymbol } = useWatchlistStore();

  // Primary: server-side REST polling every 3 s
  useLiveTickers(symbols, 3000);
  // Enhancement: client WS for instant updates when available
  useBinanceTicker(symbols);

  const { data: coins = [], isLoading } = useQuery<CoinSummary[]>({
    queryKey: ["watchlist-coins", symbols],
    queryFn: () => fetchWatchlistCoins(symbols),
    staleTime: 60_000,
    refetchInterval: 60_000,
    enabled: symbols.length > 0,
  });

  return (
    <Card className="bg-card border-border h-full">
      <CardHeader className="pb-2 pt-4 px-4">
        <CardTitle className="text-sm font-semibold flex items-center gap-2">
          <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
          Watchlist
          <span className="ml-auto text-xs font-normal text-muted-foreground">{symbols.length} coins</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-64">
          {symbols.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8 px-4">
              Add coins to your watchlist by clicking ★ on the market table.
            </p>
          ) : isLoading ? (
            <div className="space-y-2 p-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="flex items-center gap-3">
                  <Skeleton className="h-6 w-6 rounded-full" />
                  <div className="flex-1">
                    <Skeleton className="h-3.5 w-16 mb-1" />
                    <Skeleton className="h-3 w-12" />
                  </div>
                  <Skeleton className="h-4 w-14" />
                </div>
              ))}
            </div>
          ) : (
            <ul className="divide-y divide-border/40">
              {symbols.map((sym) => (
                <WatchlistRow
                  key={sym}
                  sym={sym}
                  coin={coins.find((c) => `${c.symbol}USDT` === sym)}
                  onRemove={removeSymbol}
                />
              ))}
            </ul>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
