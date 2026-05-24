export interface Holding {
  id: string;
  userId: string;
  coinId: string;       // CoinGecko id e.g. "bitcoin"
  symbol: string;       // e.g. "BTC"
  name: string;
  quantity: number;
  averageBuyPrice: number;
  currentPrice: number;
  currentValue: number;
  costBasis: number;
  pnl: number;
  pnlPercent: number;
  allocationPercent: number;
  imageUrl: string;
  createdAt: number;
  updatedAt: number;
}

export interface PortfolioSummary {
  totalValue: number;
  totalCostBasis: number;
  totalPnl: number;
  totalPnlPercent: number;
  holdings: Holding[];
  bestPerformer: Holding | null;
  worstPerformer: Holding | null;
}

export interface AddHoldingInput {
  coinId: string;
  symbol: string;
  name: string;
  quantity: number;
  averageBuyPrice: number;
  imageUrl?: string;
}
