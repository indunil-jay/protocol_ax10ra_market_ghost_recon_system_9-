import { create } from "zustand";
import type { PortfolioHoldingView } from "@/domain/portfolio/portfolio.types";

interface PortfolioState {
  holdings: PortfolioHoldingView[];
  isLoading: boolean;
  setHoldings: (holdings: PortfolioHoldingView[]) => void;
  setLoading: (loading: boolean) => void;
}

export const usePortfolioStore = create<PortfolioState>()((set) => ({
  holdings: [],
  isLoading: false,
  setHoldings: (holdings) => set({ holdings }),
  setLoading: (isLoading) => set({ isLoading }),
}));
