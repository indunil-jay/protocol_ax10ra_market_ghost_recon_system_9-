"use client";

import { useState, useMemo, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/presentation/shared/components/ui/card";
import { Skeleton } from "@/presentation/shared/components/ui/skeleton";
import { Input } from "@/presentation/shared/components/ui/input";
import { Badge } from "@/presentation/shared/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/presentation/shared/components/ui/table";
import { useFuturesCoins } from "@/presentation/dashboard/hooks/useFuturesCoins";
import { formatPrice, formatVolume, formatPercent } from "@/application/shared/formatters";
import { cn } from "@/lib/utils";
import { Search, ArrowUp, ArrowDown, ChevronsUpDown, Star } from "lucide-react";
import { useWatchlistStore } from "@/presentation/store/watchlist.store";
import type { FuturesCoin } from "@/domain/market/market.types";

// ── Formatters ────────────────────────────────────────────────────────────────

function formatFundingRate(rate: number) {
  return `${(rate * 100).toFixed(4)}%`;
}

function formatFundingCountdown(nextMs: number) {
  if (!nextMs) return "—";
  const diff = nextMs - Date.now();
  if (diff <= 0) return "Soon";
  const h = Math.floor(diff / 3_600_000);
  const m = Math.floor((diff % 3_600_000) / 60_000);
  return `${h}h ${m.toString().padStart(2, "0")}m`;
}

// ── Live price cell with flash ────────────────────────────────────────────────

function LivePriceCell({ price }: { price: number }) {
  const [flashKey, setFlashKey] = useState(0);
  const [flashClass, setFlashClass] = useState("");
  const prevRef = useRef(price);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (prevRef.current === price) return;
    const dir = price > prevRef.current ? "price-flash-up" : "price-flash-down";
    prevRef.current = price;
    if (timerRef.current) clearTimeout(timerRef.current);
    setFlashKey((k) => k + 1);
    setFlashClass(dir);
    timerRef.current = setTimeout(() => setFlashClass(""), 560);
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, [price]);

  return (
    <span key={flashKey} className={cn("inline-block px-1 rounded font-mono text-sm font-medium", flashClass)}>
      {formatPrice(price)}
    </span>
  );
}

// ── Sort ──────────────────────────────────────────────────────────────────────

type SortKey = "volume24h" | "price" | "priceChangePercent24h" | "openInterest" | "fundingRate";
type SortDir = "asc" | "desc";

function SortHead({
  label, sortKey, current, dir, onSort, className,
}: {
  label: string; sortKey: SortKey; current: SortKey; dir: SortDir;
  onSort: (k: SortKey) => void; className?: string;
}) {
  const active = current === sortKey;
  return (
    <TableHead className={cn("cursor-pointer select-none hover:text-foreground transition-colors", className)}
      onClick={() => onSort(sortKey)}>
      <span className="flex items-center gap-1">
        {label}
        {active ? (dir === "asc" ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />) : (
          <ChevronsUpDown className="w-3 h-3 opacity-40" />
        )}
      </span>
    </TableHead>
  );
}

// ── Row ───────────────────────────────────────────────────────────────────────

function FuturesRow({ coin, rank, pinned }: { coin: FuturesCoin; rank: number; pinned: boolean }) {
  const { hasSymbol, addSymbol, removeSymbol } = useWatchlistStore();
  const watchKey = `${coin.exchange}:${coin.symbol}`;
  const watched = hasSymbol(watchKey) || hasSymbol(coin.symbol);
  const isPositive = coin.priceChangePercent24h >= 0;
  const fundingPositive = coin.fundingRate >= 0;

  return (
    <TableRow className={cn(
      "hover:bg-muted/20 transition-colors group",
      pinned && "border-l-2 border-l-yellow-400/70 bg-yellow-400/5"
    )}>
      <TableCell className="text-muted-foreground text-xs w-10 text-center">
        {pinned ? <Star className="w-3 h-3 text-yellow-400 fill-yellow-400 mx-auto" /> : rank}
      </TableCell>
      <TableCell>
        <Link href={`/charts/${coin.symbol}`} className="flex items-center gap-2 group/link">
          {coin.image ? (
            <Image src={coin.image} alt={coin.name} width={24} height={24}
              className="rounded-full shrink-0" unoptimized />
          ) : (
            <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center shrink-0">
              <span className="text-[9px] font-bold text-muted-foreground">
                {coin.baseAsset.slice(0, 2)}
              </span>
            </div>
          )}
          <div>
            <span className="text-sm font-semibold group-hover/link:text-primary transition-colors">
              {coin.symbol}
            </span>
            <span className="block text-xs text-muted-foreground">{coin.name}</span>
          </div>
        </Link>
      </TableCell>
      <TableCell className="w-24">
        <Badge variant="outline" className={cn(
          "text-[10px] px-1.5 py-0 font-medium border",
          coin.exchange === "binance"
            ? "text-yellow-400 border-yellow-400/40 bg-yellow-400/10"
            : "text-orange-400 border-orange-400/40 bg-orange-400/10"
        )}>
          {coin.exchange === "binance" ? "Binance" : "Bybit"}
        </Badge>
      </TableCell>
      <TableCell className="text-right">
        <LivePriceCell price={coin.price} />
      </TableCell>
      <TableCell className={cn("text-right text-sm font-semibold", isPositive ? "price-up" : "price-down")}>
        {formatPercent(coin.priceChangePercent24h)}
      </TableCell>
      <TableCell className="text-right text-sm text-muted-foreground hidden md:table-cell">
        {formatVolume(coin.volume24h)}
      </TableCell>
      <TableCell className="text-right text-sm text-muted-foreground hidden lg:table-cell">
        {coin.openInterest > 0 ? formatVolume(coin.openInterest) : "—"}
      </TableCell>
      <TableCell className={cn(
        "text-right text-sm font-medium hidden xl:table-cell",
        fundingPositive ? "price-up" : "price-down"
      )}>
        <div>{formatFundingRate(coin.fundingRate)}</div>
        {coin.nextFundingTime > 0 && (
          <div className="text-[10px] text-muted-foreground font-normal">
            {formatFundingCountdown(coin.nextFundingTime)}
          </div>
        )}
      </TableCell>
      <TableCell className="w-10">
        <button
          onClick={() => (watched ? removeSymbol(watchKey) : addSymbol(watchKey))}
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
      <TableCell><div className="flex items-center gap-2"><Skeleton className="h-6 w-6 rounded-full" /><div><Skeleton className="h-4 w-24 mb-1" /><Skeleton className="h-3 w-16" /></div></div></TableCell>
      <TableCell><Skeleton className="h-5 w-14" /></TableCell>
      <TableCell><Skeleton className="h-4 w-20 ml-auto" /></TableCell>
      <TableCell><Skeleton className="h-4 w-12 ml-auto" /></TableCell>
      <TableCell className="hidden md:table-cell"><Skeleton className="h-4 w-16 ml-auto" /></TableCell>
      <TableCell className="hidden lg:table-cell"><Skeleton className="h-4 w-16 ml-auto" /></TableCell>
      <TableCell className="hidden xl:table-cell"><Skeleton className="h-4 w-14 ml-auto" /></TableCell>
      <TableCell />
    </TableRow>
  );
}

// ── Exchange filter tabs ───────────────────────────────────────────────────────

type ExchangeFilter = "all" | "binance" | "bybit";

// ── Main component ────────────────────────────────────────────────────────────

export function FuturesTable() {
  const [search, setSearch] = useState("");
  const [exchange, setExchange] = useState<ExchangeFilter>("all");
  const [sortKey, setSortKey] = useState<SortKey>("volume24h");
  const [sortDir, setSortDir] = useState<SortDir>("desc");

  const { data: coins, isLoading } = useFuturesCoins(5000);
  const { symbols: watchlist } = useWatchlistStore();

  function handleSort(key: SortKey) {
    if (key === sortKey) setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    else { setSortKey(key); setSortDir("desc"); }
  }

  // Filtered + sorted list
  const filtered = useMemo(() => {
    const q = search.trim().toUpperCase();
    return coins
      .filter((c) => {
        if (exchange !== "all" && c.exchange !== exchange) return false;
        if (q && !c.symbol.includes(q) && !c.name.toUpperCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => {
        const av = a[sortKey] as number;
        const bv = b[sortKey] as number;
        return sortDir === "asc" ? av - bv : bv - av;
      });
  }, [coins, search, exchange, sortKey, sortDir]);

  // Separate watchlist-pinned rows (shown at top always)
  const watchSet = useMemo(() => new Set(watchlist), [watchlist]);
  const pinned = useMemo(
    () => filtered.filter((c) => watchSet.has(`${c.exchange}:${c.symbol}`) || watchSet.has(c.symbol)),
    [filtered, watchSet]
  );
  const rest = useMemo(
    () => filtered.filter((c) => !watchSet.has(`${c.exchange}:${c.symbol}`) && !watchSet.has(c.symbol)),
    [filtered, watchSet]
  );

  const sortProps = { current: sortKey, dir: sortDir, onSort: handleSort };

  const exchangeTabs: { key: ExchangeFilter; label: string }[] = [
    { key: "all", label: "All" },
    { key: "binance", label: "Binance" },
    { key: "bybit", label: "Bybit" },
  ];

  return (
    <Card className="bg-card border-border">
      <CardHeader className="pb-3 pt-4 px-4">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          {/* Title + live dot */}
          <CardTitle className="text-sm font-semibold flex items-center gap-2 shrink-0">
            Futures Markets
            <span className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
              <span className="live-dot" />
              Live
            </span>
          </CardTitle>

          {/* Exchange filter tabs */}
          <div className="flex items-center gap-1 bg-muted/40 p-0.5 rounded-md">
            {exchangeTabs.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setExchange(tab.key)}
                className={cn(
                  "px-3 py-1 text-xs font-medium rounded transition-colors",
                  exchange === tab.key
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative flex-1 max-w-xs sm:ml-auto">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search symbol or name…"
              className="pl-8 h-8 text-xs bg-muted/40 border-border/50"
            />
          </div>

          {/* Counts */}
          <span className="text-xs text-muted-foreground whitespace-nowrap shrink-0">
            {filtered.length} pairs
          </span>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border hover:bg-transparent">
                <TableHead className="w-10 text-center">#</TableHead>
                <TableHead>Symbol</TableHead>
                <TableHead className="w-24">Exchange</TableHead>
                <SortHead label="Price" sortKey="price" {...sortProps} className="text-right" />
                <SortHead label="24h %" sortKey="priceChangePercent24h" {...sortProps} className="text-right" />
                <SortHead label="Volume 24h" sortKey="volume24h" {...sortProps} className="text-right hidden md:table-cell" />
                <SortHead label="Open Interest" sortKey="openInterest" {...sortProps} className="text-right hidden lg:table-cell" />
                <SortHead label="Funding Rate" sortKey="fundingRate" {...sortProps} className="text-right hidden xl:table-cell" />
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 12 }).map((_, i) => <SkeletonRow key={i} />)
              ) : (
                <>
                  {pinned.map((coin) => (
                    <FuturesRow key={`${coin.exchange}-${coin.symbol}`} coin={coin} rank={0} pinned />
                  ))}
                  {rest.map((coin, i) => (
                    <FuturesRow key={`${coin.exchange}-${coin.symbol}`} coin={coin} rank={pinned.length + i + 1} pinned={false} />
                  ))}
                  {filtered.length === 0 && (
                    <TableRow>
                      <TableCell colSpan={9} className="text-center py-12 text-muted-foreground text-sm">
                        No futures pairs found for "{search}"
                      </TableCell>
                    </TableRow>
                  )}
                </>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
