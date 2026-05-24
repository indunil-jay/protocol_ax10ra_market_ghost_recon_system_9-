import { create } from "zustand";
import type { Ticker, GlobalMarketStats, FearGreedData } from "@/domain/market/market.types";

interface MarketState {
  tickers: Record<string, Ticker>;
  globalStats: GlobalMarketStats | null;
  fearGreed: FearGreedData | null;
  setTicker: (ticker: Ticker) => void;
  setGlobalStats: (stats: GlobalMarketStats) => void;
  setFearGreed: (data: FearGreedData) => void;
}

export const useMarketStore = create<MarketState>()((set) => ({
  tickers: {},
  globalStats: null,
  fearGreed: null,
  setTicker: (ticker) => set((state) => ({ tickers: { ...state.tickers, [ticker.symbol]: ticker } })),
  setGlobalStats: (globalStats) => set({ globalStats }),
  setFearGreed: (fearGreed) => set({ fearGreed }),
}));
