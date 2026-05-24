import { create } from "zustand";
import type { Holding } from "@/types";

interface PortfolioState {
  holdings: Holding[];
  isLoading: boolean;
  setHoldings: (holdings: Holding[]) => void;
  setLoading: (loading: boolean) => void;
}

export const usePortfolioStore = create<PortfolioState>()((set) => ({
  holdings: [],
  isLoading: false,
  setHoldings: (holdings) => set({ holdings }),
  setLoading: (isLoading) => set({ isLoading }),
}));
