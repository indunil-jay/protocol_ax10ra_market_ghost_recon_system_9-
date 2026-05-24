import type { Holding } from "@/server/db/schema";
import { HoldingEntity } from "../../domain/entities/holding.entity";

export class HoldingMapper {
  static toDomain(raw: Holding): HoldingEntity {
    return new HoldingEntity(
      raw.id,
      raw.userId,
      raw.coinId,
      raw.symbol,
      raw.name,
      parseFloat(raw.quantity as unknown as string),
      parseFloat(raw.averageBuyPrice as unknown as string),
      raw.imageUrl,
      raw.notes,
      raw.createdAt,
      raw.updatedAt,
    );
  }
}
