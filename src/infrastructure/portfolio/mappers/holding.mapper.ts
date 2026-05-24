import type { Holding } from "@/infrastructure/database/schema";
import { HoldingEntity } from "@/domain/portfolio/entities/holding.entity";

export class HoldingMapper {
  static toDomain(raw: Holding): HoldingEntity {
    return new HoldingEntity(
      raw.id, raw.userId, raw.coinId, raw.symbol, raw.name,
      parseFloat(raw.quantity as unknown as string),
      parseFloat(raw.averageBuyPrice as unknown as string),
      raw.imageUrl, raw.notes, raw.createdAt, raw.updatedAt,
    );
  }
}
