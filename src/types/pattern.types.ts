export type PatternType = "candlestick" | "chart";

export type PatternBias = "bullish" | "bearish" | "neutral";

export type CandlestickPatternId =
  | "doji"
  | "hammer"
  | "inverted-hammer"
  | "hanging-man"
  | "shooting-star"
  | "bullish-engulfing"
  | "bearish-engulfing"
  | "morning-star"
  | "evening-star"
  | "three-white-soldiers"
  | "three-black-crows"
  | "piercing-line"
  | "dark-cloud-cover"
  | "spinning-top";

export type ChartPatternId =
  | "head-and-shoulders"
  | "inverse-head-and-shoulders"
  | "double-top"
  | "double-bottom"
  | "triple-top"
  | "triple-bottom"
  | "ascending-triangle"
  | "descending-triangle"
  | "symmetrical-triangle"
  | "bull-flag"
  | "bear-flag"
  | "cup-and-handle"
  | "wedge-rising"
  | "wedge-falling";

export type PatternId = CandlestickPatternId | ChartPatternId;

// ─── Detected pattern instance on a chart ────────────────────────────────────
export interface DetectedPattern {
  id: PatternId;
  type: PatternType;
  bias: PatternBias;
  confidence: number;        // 0–100
  startIndex: number;
  endIndex: number;
  startTime: number;
  endTime: number;
  targetPrice?: number;
  stopLossPrice?: number;
}

// ─── Learning content for the pattern learning center ────────────────────────
export interface PatternContent {
  id: PatternId;
  name: string;
  type: PatternType;
  bias: PatternBias;
  reliability: "high" | "medium" | "low";
  shortDescription: string;
  psychology: string;
  detectionRules: string;
  entryConfirmation: string;
  stopLoss: string;
  profitTarget: string;
  exampleDescription: string;
  relatedPatterns: PatternId[];
}
