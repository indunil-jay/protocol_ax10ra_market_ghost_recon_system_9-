export class HoldingEntity {
  constructor(
    public readonly id: string,
    public readonly userId: string,
    public readonly coinId: string,
    public readonly symbol: string,
    public readonly name: string,
    public readonly quantity: number,
    public readonly averageBuyPrice: number,
    public readonly imageUrl: string | null,
    public readonly notes: string | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}

  getCostBasis(): number {
    return this.quantity * this.averageBuyPrice;
  }

  getCurrentValue(currentPrice: number): number {
    return this.quantity * currentPrice;
  }

  getPnl(currentPrice: number): number {
    return (currentPrice - this.averageBuyPrice) * this.quantity;
  }

  getPnlPercentage(currentPrice: number): number {
    if (this.averageBuyPrice === 0) return 0;
    return ((currentPrice - this.averageBuyPrice) / this.averageBuyPrice) * 100;
  }
}
