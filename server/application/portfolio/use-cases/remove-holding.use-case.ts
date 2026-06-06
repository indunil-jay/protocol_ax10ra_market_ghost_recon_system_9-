import type { IPortfolioRepository } from "@/domain/portfolio/interfaces/portfolio-repository.interface";
import { HoldingNotFoundError } from "@/domain/portfolio/errors/portfolio.errors";

export class RemoveHoldingUseCase {
  constructor(private readonly portfolioRepo: IPortfolioRepository) {}

  async execute(holdingId: string, userId: string): Promise<void> {
    const deleted = await this.portfolioRepo.deleteHolding(holdingId, userId);
    if (!deleted) throw new HoldingNotFoundError();
  }
}
