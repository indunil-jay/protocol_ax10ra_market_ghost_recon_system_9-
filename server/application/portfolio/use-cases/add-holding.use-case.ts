import type { IPortfolioRepository } from "@/domain/portfolio/interfaces/portfolio-repository.interface";
import type { AddHoldingDto, HoldingDto } from "@/application/portfolio/dtos/holding.dto";

export class AddHoldingUseCase {
  constructor(private readonly portfolioRepo: IPortfolioRepository) {}

  async execute(userId: string, dto: AddHoldingDto): Promise<HoldingDto> {
    const existing = await this.portfolioRepo.findHoldingByCoinId(userId, dto.coinId);

    if (existing) {
      const totalQty = existing.quantity + dto.quantity;
      const weightedAvg =
        (existing.quantity * existing.averageBuyPrice + dto.quantity * dto.averageBuyPrice) /
        totalQty;

      return (await this.portfolioRepo.updateHolding(existing.id, userId, {
        quantity: String(totalQty),
        averageBuyPrice: String(weightedAvg),
      }))!;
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
