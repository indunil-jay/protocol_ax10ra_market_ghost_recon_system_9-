import type { Candle } from "@/types/market.types";

// ─── Basic math ───────────────────────────────────────────────────────────────

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function round(value: number, decimals: number): number {
  const factor = Math.pow(10, decimals);
  return Math.round(value * factor) / factor;
}

export function percentageChange(from: number, to: number): number {
  if (from === 0) return 0;
  return ((to - from) / from) * 100;
}

// ─── Candle helpers ───────────────────────────────────────────────────────────

export function extractCloses(candles: Candle[]): number[] {
  return candles.map((c) => c.close);
}

export function extractHighs(candles: Candle[]): number[] {
  return candles.map((c) => c.high);
}

export function extractLows(candles: Candle[]): number[] {
  return candles.map((c) => c.low);
}

export function extractVolumes(candles: Candle[]): number[] {
  return candles.map((c) => c.volume);
}

// ─── Support / Resistance (pivot point method) ───────────────────────────────

export function findSupportLevels(
  candles: Candle[],
  lookback = 5
): number[] {
  const levels: number[] = [];
  for (let i = lookback; i < candles.length - lookback; i++) {
    const low = candles[i].low;
    const isSupport = candles
      .slice(i - lookback, i + lookback + 1)
      .every((c, idx) => idx === lookback || c.low >= low);
    if (isSupport) levels.push(low);
  }
  return [...new Set(levels)].sort((a, b) => a - b);
}

export function findResistanceLevels(
  candles: Candle[],
  lookback = 5
): number[] {
  const levels: number[] = [];
  for (let i = lookback; i < candles.length - lookback; i++) {
    const high = candles[i].high;
    const isResistance = candles
      .slice(i - lookback, i + lookback + 1)
      .every((c, idx) => idx === lookback || c.high <= high);
    if (isResistance) levels.push(high);
  }
  return [...new Set(levels)].sort((a, b) => a - b);
}
