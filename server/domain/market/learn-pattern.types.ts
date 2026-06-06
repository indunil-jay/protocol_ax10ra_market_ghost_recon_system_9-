export type PatternCategory =
  | "candlestick-single"
  | "candlestick-two"
  | "candlestick-three"
  | "chart-reversal"
  | "chart-continuation"
  | "harmonic"
  | "price-action";

export interface LearnPattern {
  id: string;
  name: string;
  category: PatternCategory;
  bias: "bullish" | "bearish" | "neutral";
  reliability: "high" | "medium" | "low";
  shortDescription: string;
  psychology: string;
  detectionRules: string;
  entryConfirmation: string;
  stopLoss: string;
  tricks?: string;
  profitTarget: string;
  exampleDescription: string;
  commonMistakes: string;
  relatedPatterns: string[];
}

export interface CategoryMeta {
  label: string;
  icon: string;
  parent: "candlestick" | "chart" | "harmonic" | "price-action";
  description: string;
  color: string;
}

export const CATEGORY_META: Record<PatternCategory, CategoryMeta> = {
  "candlestick-single": {
    label: "Single Candle",
    icon: "🕯",
    parent: "candlestick",
    description: "Patterns formed by a single candlestick that signal potential reversals or indecision",
    color: "orange",
  },
  "candlestick-two": {
    label: "Two Candle",
    icon: "🕯🕯",
    parent: "candlestick",
    description: "Two-candle reversal and continuation patterns",
    color: "amber",
  },
  "candlestick-three": {
    label: "Three Candle",
    icon: "🕯🕯🕯",
    parent: "candlestick",
    description: "Three-candle patterns with the highest reliability among candlestick signals",
    color: "yellow",
  },
  "chart-reversal": {
    label: "Reversal",
    icon: "↩",
    parent: "chart",
    description: "Multi-week chart patterns that signal a major trend change",
    color: "red",
  },
  "chart-continuation": {
    label: "Continuation",
    icon: "→",
    parent: "chart",
    description: "Consolidation patterns that resolve in the direction of the prior trend",
    color: "blue",
  },
  "harmonic": {
    label: "Harmonic",
    icon: "🔺",
    parent: "harmonic",
    description: "Fibonacci-based geometric patterns with precise entry, stop, and target levels",
    color: "purple",
  },
  "price-action": {
    label: "Price Action",
    icon: "💎",
    parent: "price-action",
    description: "Pure price action setups: pin bars, inside bars, and key reversal structures",
    color: "cyan",
  },
};

export const PARENT_GROUPS = [
  {
    key: "candlestick" as const,
    label: "Candlestick",
    icon: "🕯",
    categories: ["candlestick-single", "candlestick-two", "candlestick-three"] as PatternCategory[],
  },
  {
    key: "chart" as const,
    label: "Chart Patterns",
    icon: "📊",
    categories: ["chart-reversal", "chart-continuation"] as PatternCategory[],
  },
  {
    key: "harmonic" as const,
    label: "Harmonic",
    icon: "🔺",
    categories: ["harmonic"] as PatternCategory[],
  },
  {
    key: "price-action" as const,
    label: "Price Action",
    icon: "💎",
    categories: ["price-action"] as PatternCategory[],
  },
];
