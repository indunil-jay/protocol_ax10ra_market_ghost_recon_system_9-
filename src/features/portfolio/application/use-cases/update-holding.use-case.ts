import type { IPortfolioRepository } from "../../domain/interfaces/portfolio-repository.interface";
import { HoldingNotFoundError } from "../../domain/errors/portfolio.errors";
import type { UpdateHoldingDto } from "../dtos/holding.dto";

export class UpdateHoldingUseCase {
  constructor(private readonly portfolioRepo: IPortfolioRepository) {}

  async execute(userId: string, dto: UpdateHoldingDto): Promise<void> {
    const updated = await this.portfolioRepo.updateHolding(dto.holdingId, userId, {
      ...(dto.quantity !== undefined && { quantity: String(dto.quantity) }),
      ...(dto.averageBuyPrice !== undefined && { averageBuyPrice: String(dto.averageBuyPrice) }),
      ...(dto.notes !== undefined && { notes: dto.notes }),
    });

    if (!updated) throw new HoldingNotFoundError();
  }
}
