import { eq, and, desc } from "drizzle-orm";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import type * as schema from "@/server/db/schema";
import { holdings } from "@/server/db/schema";
import type {
  IPortfolioRepository,
  CreateHoldingData,
  UpdateHoldingData,
} from "../../domain/interfaces/portfolio-repository.interface";
import type { HoldingEntity } from "../../domain/entities/holding.entity";
import { HoldingMapper } from "../mappers/holding.mapper";

type DB = PostgresJsDatabase<typeof schema>;

export class DrizzlePortfolioRepository implements IPortfolioRepository {
  constructor(private readonly db: DB) {}

  async findHoldingsByUserId(userId: string): Promise<HoldingEntity[]> {
    const rows = await this.db
      .select()
      .from(holdings)
      .where(eq(holdings.userId, userId))
      .orderBy(desc(holdings.createdAt));
    return rows.map(HoldingMapper.toDomain);
  }

  async findHoldingById(id: string, userId: string): Promise<HoldingEntity | null> {
    const [row] = await this.db
      .select()
      .from(holdings)
      .where(and(eq(holdings.id, id), eq(holdings.userId, userId)))
      .limit(1);
    return row ? HoldingMapper.toDomain(row) : null;
  }

  async findHoldingByCoinId(userId: string, coinId: string): Promise<HoldingEntity | null> {
    const [row] = await this.db
      .select()
      .from(holdings)
      .where(and(eq(holdings.userId, userId), eq(holdings.coinId, coinId)))
      .limit(1);
    return row ? HoldingMapper.toDomain(row) : null;
  }

  async createHolding(data: CreateHoldingData): Promise<HoldingEntity> {
    const [row] = await this.db.insert(holdings).values(data).returning();
    return HoldingMapper.toDomain(row!);
  }

  async updateHolding(
    id: string,
    userId: string,
    data: UpdateHoldingData
  ): Promise<HoldingEntity | null> {
    const [row] = await this.db
      .update(holdings)
      .set({ ...data, updatedAt: new Date() })
      .where(and(eq(holdings.id, id), eq(holdings.userId, userId)))
      .returning();
    return row ? HoldingMapper.toDomain(row) : null;
  }

  async deleteHolding(id: string, userId: string): Promise<HoldingEntity | null> {
    const [row] = await this.db
      .delete(holdings)
      .where(and(eq(holdings.id, id), eq(holdings.userId, userId)))
      .returning();
    return row ? HoldingMapper.toDomain(row) : null;
  }
}
