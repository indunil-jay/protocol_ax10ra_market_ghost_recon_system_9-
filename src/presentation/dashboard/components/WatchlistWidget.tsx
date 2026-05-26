"use client";

import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import Image from "next/image";
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/shared/components/ui/card";
import { Skeleton } from "@/presentation/shared/components/ui/skeleton";
import { ScrollArea } from "@/presentation/shared/components/ui/scroll-area";
import { useWatchlistStore } from "@/presentation/store/watchlist.store";
import { formatPrice, formatPercent } from "@/application/shared/formatters";
import { cn } from "@/lib/utils";
import type { ApiResponse } from "@/application/shared/api.types";
import type { CoinSummary } from "@/domain/market/market.types";
import { Star, TrendingUp, TrendingDown } from "lucide-react";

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
              {symbols.map((sym) => {
                const coin = coins.find((c) => `${c.symbol}USDT` === sym);
                const isPositive = (coin?.priceChangePercent24h ?? 0) >= 0;
                return (
                  <li key={sym}>
                    <div className="flex items-center gap-3 px-4 py-2.5 hover:bg-muted/20 transition-colors group">
                      {coin?.image ? (
                        <Image
                          src={coin.image}
                          alt={coin.name}
                          width={20}
                          height={20}
                          className="rounded-full shrink-0"
                          unoptimized
                        />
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
                          {coin ? formatPrice(coin.currentPrice) : "—"}
                        </p>
                        {coin && (
                          <p
                            className={cn(
                              "text-xs font-semibold flex items-center justify-end gap-0.5",
                              isPositive ? "price-up" : "price-down"
                            )}
                          >
                            {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                            {formatPercent(coin.priceChangePercent24h)}
                          </p>
                        )}
                      </div>
                      <button
                        onClick={() => removeSymbol(sym)}
                        className="opacity-0 group-hover:opacity-100 p-1 rounded text-muted-foreground hover:text-destructive transition-all"
                        aria-label="Remove from watchlist"
                      >
                        ×
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
