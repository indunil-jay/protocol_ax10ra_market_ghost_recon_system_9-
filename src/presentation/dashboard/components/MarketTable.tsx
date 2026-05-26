"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/shared/components/ui/card";
import { Skeleton } from "@/presentation/shared/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/presentation/shared/components/ui/table";
import { useMarketCoins } from "@/presentation/dashboard/hooks/useMarketCoins";
import { formatPrice, formatVolume, formatPercent } from "@/application/shared/formatters";
import { cn } from "@/lib/utils";
import { ArrowUp, ArrowDown, ChevronsUpDown, Star } from "lucide-react";
import { useWatchlistStore } from "@/presentation/store/watchlist.store";
import type { CoinSummary } from "@/domain/market/market.types";

// ── Sparkline SVG ──────────────────────────────────────────────────────────────

function Sparkline({ prices, isPositive }: { prices: number[]; isPositive: boolean }) {
  if (!prices.length) return null;

  const w = 80;
  const h = 28;
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const range = max - min || 1;

  const points = prices
    .map((p, i) => {
      const x = (i / (prices.length - 1)) * w;
      const y = h - ((p - min) / range) * h;
      return `${x},${y}`;
    })
    .join(" ");

  const color = isPositive ? "#4ade80" : "#f87171";

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-20 h-7">
      <polyline points={points} fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

// ── Sort controls ──────────────────────────────────────────────────────────────

type SortKey = "marketCapRank" | "currentPrice" | "priceChangePercent24h" | "marketCap" | "totalVolume";
type SortDir = "asc" | "desc";

function SortableHead({
  label,
  sortKey,
  current,
  dir,
  onSort,
  className,
}: {
  label: string;
  sortKey: SortKey;
  current: SortKey;
  dir: SortDir;
  onSort: (k: SortKey) => void;
  className?: string;
}) {
  const active = current === sortKey;
  return (
    <TableHead
      className={cn("cursor-pointer select-none hover:text-foreground transition-colors", className)}
      onClick={() => onSort(sortKey)}
    >
      <span className="flex items-center gap-1">
        {label}
        {active ? (
          dir === "asc" ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />
        ) : (
          <ChevronsUpDown className="w-3 h-3 opacity-40" />
        )}
      </span>
    </TableHead>
  );
}

// ── Row ────────────────────────────────────────────────────────────────────────

function CoinRow({ coin }: { coin: CoinSummary }) {
  const { hasSymbol, addSymbol, removeSymbol } = useWatchlistStore();
  const symbol = `${coin.symbol}USDT`;
  const watched = hasSymbol(symbol);
  const isPositive = coin.priceChangePercent24h >= 0;

  return (
    <TableRow className="hover:bg-muted/20 transition-colors group">
      <TableCell className="text-muted-foreground text-xs w-10 text-center">
        {coin.marketCapRank}
      </TableCell>
      <TableCell>
        <Link href={`/charts/${symbol}`} className="flex items-center gap-2 group/link">
          <Image
            src={coin.image}
            alt={coin.name}
            width={24}
            height={24}
            className="rounded-full shrink-0"
            unoptimized
          />
          <div>
            <span className="text-sm font-semibold group-hover/link:text-primary transition-colors">
              {coin.name}
            </span>
            <span className="block text-xs text-muted-foreground">{coin.symbol}</span>
          </div>
        </Link>
      </TableCell>
      <TableCell className="text-right font-mono text-sm font-medium">
        {formatPrice(coin.currentPrice)}
      </TableCell>
      <TableCell
        className={cn(
          "text-right text-sm font-semibold",
          isPositive ? "price-up" : "price-down"
        )}
      >
        {formatPercent(coin.priceChangePercent24h)}
      </TableCell>
      <TableCell className="text-right text-sm text-muted-foreground hidden md:table-cell">
        {formatVolume(coin.marketCap)}
      </TableCell>
      <TableCell className="text-right text-sm text-muted-foreground hidden lg:table-cell">
        {formatVolume(coin.totalVolume)}
      </TableCell>
      <TableCell className="hidden xl:table-cell">
        <Sparkline prices={coin.sparklineIn7d} isPositive={isPositive} />
      </TableCell>
      <TableCell className="w-10">
        <button
          onClick={() => (watched ? removeSymbol(symbol) : addSymbol(symbol))}
          className={cn(
            "p-1 rounded transition-colors opacity-0 group-hover:opacity-100",
            watched ? "opacity-100 text-yellow-400" : "text-muted-foreground hover:text-yellow-400"
          )}
          aria-label={watched ? "Remove from watchlist" : "Add to watchlist"}
        >
          <Star className={cn("w-3.5 h-3.5", watched && "fill-current")} />
        </button>
      </TableCell>
    </TableRow>
  );
}

function SkeletonRow() {
  return (
    <TableRow>
      <TableCell><Skeleton className="h-4 w-6 mx-auto" /></TableCell>
      <TableCell>
        <div className="flex items-center gap-2">
          <Skeleton className="h-6 w-6 rounded-full" />
          <div>
            <Skeleton className="h-4 w-24 mb-1" />
            <Skeleton className="h-3 w-12" />
          </div>
        </div>
      </TableCell>
      <TableCell><Skeleton className="h-4 w-20 ml-auto" /></TableCell>
      <TableCell><Skeleton className="h-4 w-12 ml-auto" /></TableCell>
      <TableCell className="hidden md:table-cell"><Skeleton className="h-4 w-16 ml-auto" /></TableCell>
      <TableCell className="hidden lg:table-cell"><Skeleton className="h-4 w-16 ml-auto" /></TableCell>
      <TableCell className="hidden xl:table-cell"><Skeleton className="h-7 w-20" /></TableCell>
      <TableCell />
    </TableRow>
  );
}

// ── Market Table ───────────────────────────────────────────────────────────────

export function MarketTable() {
  const [sortKey, setSortKey] = useState<SortKey>("marketCapRank");
  const [sortDir, setSortDir] = useState<SortDir>("asc");
  const { data: coins = [], isLoading } = useMarketCoins(1, 100);

  function handleSort(key: SortKey) {
    if (key === sortKey) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir(key === "marketCapRank" ? "asc" : "desc");
    }
  }

  const sorted = useMemo(() => {
    return [...coins].sort((a, b) => {
      const av = a[sortKey] as number;
      const bv = b[sortKey] as number;
      return sortDir === "asc" ? av - bv : bv - av;
    });
  }, [coins, sortKey, sortDir]);

  const sortProps = { current: sortKey, dir: sortDir, onSort: handleSort };

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-2 pt-4 px-4">
        <CardTitle className="text-sm font-semibold">
          Market Overview
          <span className="ml-2 text-xs font-normal text-muted-foreground">Top 100 by Market Cap</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <SortableHead label="#" sortKey="marketCapRank" {...sortProps} className="w-10 text-center" />
                <TableHead>Name</TableHead>
                <SortableHead label="Price" sortKey="currentPrice" {...sortProps} className="text-right" />
                <SortableHead label="24h %" sortKey="priceChangePercent24h" {...sortProps} className="text-right" />
                <SortableHead label="Market Cap" sortKey="marketCap" {...sortProps} className="text-right hidden md:table-cell" />
                <SortableHead label="Volume 24h" sortKey="totalVolume" {...sortProps} className="text-right hidden lg:table-cell" />
                <TableHead className="hidden xl:table-cell">7d Chart</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading
                ? Array.from({ length: 10 }).map((_, i) => <SkeletonRow key={i} />)
                : sorted.map((coin) => <CoinRow key={coin.id} coin={coin} />)}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
