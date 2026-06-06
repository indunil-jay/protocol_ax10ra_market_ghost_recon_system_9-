"use client";

import { useState, useCallback } from "react";
import dynamic from "next/dynamic";
import {
  ArrowUp,
  ArrowDown,
  RefreshCw,
  MousePointer2,
  Minus,
  TrendingUp,
  Trash2,
  MoveRight,
} from "lucide-react";
import { useCandles } from "@/presentation/charts/hooks/useCandles";
import { useTicker } from "@/presentation/charts/hooks/useTicker";
import { formatPrice } from "@/application/shared/formatters";
import { cn } from "@/lib/utils";
import type { DrawingTool } from "./CandlestickChart";

const CandlestickChart = dynamic(
  () => import("./CandlestickChart").then((m) => m.CandlestickChart),
  { ssr: false, loading: () => <ChartSkeleton /> }
);

const INTERVALS = [
  { label: "1m", value: "1m" },
  { label: "5m", value: "5m" },
  { label: "15m", value: "15m" },
  { label: "1h", value: "1h" },
  { label: "4h", value: "4h" },
  { label: "1D", value: "1d" },
  { label: "1W", value: "1w" },
] as const;

const TOOLS: { id: DrawingTool; icon: React.ElementType; title: string }[] = [
  { id: "cursor", icon: MousePointer2, title: "Cursor (pan & zoom)" },
  { id: "hline", icon: Minus, title: "Horizontal Line" },
  { id: "trendline", icon: TrendingUp, title: "Trend Line" },
  { id: "ray", icon: MoveRight, title: "Ray (extended line)" },
];

interface CrosshairBar {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

function ChartSkeleton() {
  return <div className="w-full h-full bg-[#0f1117] animate-pulse rounded-md" />;
}

interface Props {
  symbol: string;
}

export function ChartPage({ symbol }: Props) {
  const [interval, setInterval] = useState("1h");
  const [hovered, setHovered] = useState<CrosshairBar | null>(null);
  const [activeTool, setActiveTool] = useState<DrawingTool>("cursor");
  const [clearKey, setClearKey] = useState(0);

  const { data: candles, isLoading, isError, refetch, isFetching } = useCandles(symbol, interval);
  const { data: ticker } = useTicker(symbol);

  const handleCrosshair = useCallback((bar: CrosshairBar | null) => {
    setHovered(bar);
  }, []);

  const handleToolSelect = (tool: DrawingTool) => {
    setActiveTool(tool);
  };

  const displayBar = hovered ?? (candles?.length ? candles[candles.length - 1] : null);
  const isUp = (displayBar?.close ?? 0) >= (displayBar?.open ?? 0);

  const priceChange = ticker?.priceChangePercent ?? 0;
  const priceUp = priceChange >= 0;

  const baseSymbol = symbol.replace(/USDT$|PERP$|USD$/, "");

  return (
    <div className="flex flex-col h-full bg-[#0f1117] text-white">

      {/* ── Header ──────────────────────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 border-b border-gray-800">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold tracking-tight">{baseSymbol}</span>
          <span className="text-xs text-gray-500">/USDT</span>
        </div>

        {ticker && (
          <>
            <span className={cn("text-2xl font-mono font-semibold", priceUp ? "text-green-400" : "text-red-400")}>
              {formatPrice(ticker.price)}
            </span>
            <div className={cn("flex items-center gap-1 text-sm font-medium", priceUp ? "text-green-400" : "text-red-400")}>
              {priceUp ? <ArrowUp className="w-3.5 h-3.5" /> : <ArrowDown className="w-3.5 h-3.5" />}
              {Math.abs(priceChange).toFixed(2)}%
            </div>

            <div className="flex gap-4 text-xs text-gray-400 ml-auto">
              <span>24h H: <span className="text-gray-200">{formatPrice(ticker.high24h)}</span></span>
              <span>24h L: <span className="text-gray-200">{formatPrice(ticker.low24h)}</span></span>
              <span>Vol: <span className="text-gray-200">{(ticker.volume24h / 1e6).toFixed(1)}M</span></span>
            </div>
          </>
        )}
      </div>

      {/* ── Toolbar: intervals + OHLCV legend ───────────────────────────────── */}
      <div className="flex items-center gap-2 px-4 py-2 border-b border-gray-800">
        <div className="flex gap-1">
          {INTERVALS.map((iv) => (
            <button
              key={iv.value}
              onClick={() => setInterval(iv.value)}
              className={cn(
                "px-2.5 py-1 text-xs rounded font-medium transition-colors",
                interval === iv.value
                  ? "bg-blue-600 text-white"
                  : "text-gray-400 hover:text-gray-200 hover:bg-gray-800"
              )}
            >
              {iv.label}
            </button>
          ))}
        </div>

        <button
          onClick={() => refetch()}
          className="ml-2 p-1 text-gray-500 hover:text-gray-300 transition-colors"
          title="Refresh"
        >
          <RefreshCw className={cn("w-3.5 h-3.5", isFetching && "animate-spin")} />
        </button>

        {/* OHLCV legend */}
        {displayBar && (
          <div className="ml-auto flex gap-3 text-xs font-mono">
            <span>O: <span className={cn(isUp ? "text-green-400" : "text-red-400")}>{formatPrice(displayBar.open)}</span></span>
            <span>H: <span className={cn(isUp ? "text-green-400" : "text-red-400")}>{formatPrice(displayBar.high)}</span></span>
            <span>L: <span className={cn(isUp ? "text-green-400" : "text-red-400")}>{formatPrice(displayBar.low)}</span></span>
            <span>C: <span className={cn(isUp ? "text-green-400" : "text-red-400")}>{formatPrice(displayBar.close)}</span></span>
          </div>
        )}
      </div>

      {/* ── Chart area ──────────────────────────────────────────────────────── */}
      <div className="flex-1 min-h-0 flex">

        {/* Left drawing tools strip */}
        <div className="flex flex-col items-center justify-between py-3 px-1 bg-[#0f1117] border-r border-gray-800 w-10 shrink-0">
          <div className="flex flex-col items-center gap-1">
            {TOOLS.map(({ id, icon: Icon, title }) => (
              <button
                key={id}
                title={title}
                onClick={() => handleToolSelect(id)}
                className={cn(
                  "w-7 h-7 flex items-center justify-center rounded transition-colors",
                  activeTool === id
                    ? "bg-blue-600 text-white"
                    : "text-gray-500 hover:text-gray-200 hover:bg-gray-800"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
              </button>
            ))}
          </div>

          {/* Clear all at bottom */}
          <button
            title="Clear all drawings"
            onClick={() => setClearKey((k) => k + 1)}
            className="w-7 h-7 flex items-center justify-center rounded text-gray-600 hover:text-red-400 hover:bg-gray-800 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Chart canvas */}
        <div className="flex-1 min-w-0 relative">
          {isError && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-gray-400">
              <p>Failed to load chart data</p>
              <button onClick={() => refetch()} className="px-4 py-2 bg-gray-800 rounded text-sm hover:bg-gray-700">
                Retry
              </button>
            </div>
          )}

          {isLoading && <ChartSkeleton />}

          {!isLoading && !isError && candles && (
            <CandlestickChart
              candles={candles}
              onCrosshairMove={handleCrosshair}
              activeTool={activeTool}
              clearKey={clearKey}
            />
          )}
        </div>
      </div>
    </div>
  );
}
