import type { Candle } from "@/domain/market/market.types";

export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function round(value: number, decimals: number): number {
  return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
}

export function percentageChange(from: number, to: number): number {
  if (from === 0) return 0;
  return ((to - from) / from) * 100;
}

export function extractCloses(candles: Candle[]): number[] { return candles.map((c) => c.close); }
export function extractHighs(candles: Candle[]): number[] { return candles.map((c) => c.high); }
export function extractLows(candles: Candle[]): number[] { return candles.map((c) => c.low); }
export function extractVolumes(candles: Candle[]): number[] { return candles.map((c) => c.volume); }

export function findSupportLevels(candles: Candle[], lookback = 5): number[] {
  const levels: number[] = [];
  for (let i = lookback; i < candles.length - lookback; i++) {
    const low = candles[i].low;
    if (candles.slice(i - lookback, i + lookback + 1).every((c, idx) => idx === lookback || c.low >= low))
      levels.push(low);
  }
  return [...new Set(levels)].sort((a, b) => a - b);
}

export function findResistanceLevels(candles: Candle[], lookback = 5): number[] {
  const levels: number[] = [];
  for (let i = lookback; i < candles.length - lookback; i++) {
    const high = candles[i].high;
    if (candles.slice(i - lookback, i + lookback + 1).every((c, idx) => idx === lookback || c.high <= high))
      levels.push(high);
  }
  return [...new Set(levels)].sort((a, b) => a - b);
}
