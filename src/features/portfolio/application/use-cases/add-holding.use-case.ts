import type { IPortfolioRepository } from "../../domain/interfaces/portfolio-repository.interface";
import type { AddHoldingDto, HoldingDto } from "../dtos/holding.dto";

export class AddHoldingUseCase {
  constructor(private readonly portfolioRepo: IPortfolioRepository) {}

  async execute(userId: string, dto: AddHoldingDto): Promise<HoldingDto> {
    const existing = await this.portfolioRepo.findHoldingByCoinId(userId, dto.coinId);

    if (existing) {
      const totalQty = existing.quantity + dto.quantity;
      const weightedAvg =
        (existing.quantity * existing.averageBuyPrice + dto.quantity * dto.averageBuyPrice) /
        totalQty;

      const updated = await this.portfolioRepo.updateHolding(existing.id, userId, {
        quantity: String(totalQty),
        averageBuyPrice: String(weightedAvg),
      });

      return updated!;
    }

    return this.portfolioRepo.createHolding({
      userId,
      coinId: dto.coinId,
      symbol: dto.symbol,
      name: dto.name,
      quantity: String(dto.quantity),
      averageBuyPrice: String(dto.averageBuyPrice),
      imageUrl: dto.imageUrl,
    });
  }
}
