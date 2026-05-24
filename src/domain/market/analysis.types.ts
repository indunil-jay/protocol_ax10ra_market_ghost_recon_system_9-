import type { DetectedPattern } from "@/domain/market/pattern.types";
import type { IndicatorId } from "@/domain/market/indicator.types";

export type TrendDirection = "bullish" | "bearish" | "sideways";
export type SignalStrength = "strong" | "moderate" | "weak";

export interface IndicatorSignal {
  indicator: IndicatorId;
  value: number;
  signal: "buy" | "sell" | "neutral";
  strength: SignalStrength;
  description: string;
}

export interface VolatilityAnalysis {
  atr: number;
  atrPercent: number;
  bollingerWidth: number;
  isHighVolatility: boolean;
}

export interface TokenAnalysis {
  symbol: string;
  coinId: string;
  analyzedAt: number;
  trend: TrendDirection;
  trendStrength: SignalStrength;
  overallSignal: "buy" | "sell" | "neutral";
  riskScore: number;
  indicators: IndicatorSignal[];
  detectedPatterns: DetectedPattern[];
  volatility: VolatilityAnalysis;
  bullishSummary: string;
  bearishSummary: string;
  keyLevels: { support: number[]; resistance: number[] };
}
