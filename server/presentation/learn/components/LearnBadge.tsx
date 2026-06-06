import { cn } from "@/lib/utils";
import type { PatternBias } from "@/domain/market/pattern.types";

const BIAS_STYLES: Record<PatternBias, string> = {
  bullish: "bg-green-500/15 text-green-400 border border-green-500/30",
  bearish: "bg-red-500/15 text-red-400 border border-red-500/30",
  neutral: "bg-yellow-500/15 text-yellow-400 border border-yellow-500/30",
};

const RELIABILITY_STYLES = {
  high: "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30",
  medium: "bg-blue-500/15 text-blue-400 border border-blue-500/30",
  low: "bg-gray-500/15 text-gray-400 border border-gray-500/30",
};

const CATEGORY_STYLES = {
  momentum: "bg-purple-500/15 text-purple-400 border border-purple-500/30",
  trend: "bg-blue-500/15 text-blue-400 border border-blue-500/30",
  volatility: "bg-orange-500/15 text-orange-400 border border-orange-500/30",
  volume: "bg-cyan-500/15 text-cyan-400 border border-cyan-500/30",
};

interface Props {
  variant: "bias" | "reliability" | "type" | "category";
  value: string;
  className?: string;
}

export function LearnBadge({ variant, value, className }: Props) {
  let style = "";

  if (variant === "bias") style = BIAS_STYLES[value as PatternBias] ?? "";
  else if (variant === "reliability") style = RELIABILITY_STYLES[value as keyof typeof RELIABILITY_STYLES] ?? "";
  else if (variant === "category") style = CATEGORY_STYLES[value as keyof typeof CATEGORY_STYLES] ?? "";
  else style = "bg-gray-700/50 text-gray-300 border border-gray-600";

  const label =
    variant === "reliability" ? `${value} reliability` :
    variant === "type" ? (value === "candlestick" ? "Candlestick" : "Chart Pattern") :
    value;

  return (
    <span className={cn("inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize", style, className)}>
      {label}
    </span>
  );
}
