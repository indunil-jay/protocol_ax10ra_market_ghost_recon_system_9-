export type IndicatorId =
  | "rsi"
  | "macd"
  | "ema"
  | "sma"
  | "bollinger"
  | "atr"
  | "stochastic"
  | "vwap"
  | "obv";

export interface IndicatorResult {
  time: number;
  value: number;
}

export interface MACDResult {
  time: number;
  macd: number;
  signal: number;
  histogram: number;
}

export interface BollingerResult {
  time: number;
  upper: number;
  middle: number;
  lower: number;
}

export interface StochasticResult {
  time: number;
  k: number;
  d: number;
}

// ─── Indicator configuration for the UI overlay ──────────────────────────────
export interface IndicatorConfig {
  id: IndicatorId;
  label: string;
  enabled: boolean;
  params: Record<string, number>;
  color?: string;
}

// ─── Learning content for the indicator learning center ──────────────────────
export interface IndicatorContent {
  id: IndicatorId;
  name: string;
  shortDescription: string;
  category: "momentum" | "trend" | "volatility" | "volume";
  formula: string;
  explanation: string;
  howItWorks: string;
  whenToUse: string;
  entryStrategy: string;
  exitStrategy: string;
  riskManagement: string;
  limitations: string;
  defaultParams: Record<string, number>;
  relatedIndicators: IndicatorId[];
}
