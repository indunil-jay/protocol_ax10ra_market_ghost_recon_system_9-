export interface PortfolioHoldingView {
  id: string;
  userId: string;
  coinId: string;
  symbol: string;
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
  holdings: PortfolioHoldingView[];
  bestPerformer: PortfolioHoldingView | null;
  worstPerformer: PortfolioHoldingView | null;
}
