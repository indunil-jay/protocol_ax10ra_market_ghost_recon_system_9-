import { eq, and } from "drizzle-orm";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import type * as schema from "@/server/db/schema";
import { watchlistItems } from "@/server/db/schema";
import type {
  IWatchlistRepository,
  WatchlistItemData,
  AddWatchlistItemData,
} from "../../domain/interfaces/watchlist-repository.interface";

type DB = PostgresJsDatabase<typeof schema>;

export class DrizzleWatchlistRepository implements IWatchlistRepository {
  constructor(private readonly db: DB) {}

  async findByUserId(userId: string): Promise<WatchlistItemData[]> {
    return this.db
      .select()
      .from(watchlistItems)
      .where(eq(watchlistItems.userId, userId))
      .orderBy(watchlistItems.addedAt);
  }

  async isWatched(userId: string, symbol: string): Promise<boolean> {
    const [row] = await this.db
      .select({ id: watchlistItems.id })
      .from(watchlistItems)
      .where(and(eq(watchlistItems.userId, userId), eq(watchlistItems.symbol, symbol)))
      .limit(1);
    return Boolean(row);
  }

  async add(data: AddWatchlistItemData): Promise<WatchlistItemData> {
    const [row] = await this.db
      .insert(watchlistItems)
      .values(data)
      .onConflictDoNothing()
      .returning();

    if (!row) {
      const [existing] = await this.db
        .select()
        .from(watchlistItems)
        .where(
          and(eq(watchlistItems.userId, data.userId), eq(watchlistItems.symbol, data.symbol))
        )
        .limit(1);
      return existing!;
    }

    return row;
  }

  async remove(userId: string, symbol: string): Promise<WatchlistItemData | null> {
    const [row] = await this.db
      .delete(watchlistItems)
      .where(and(eq(watchlistItems.userId, userId), eq(watchlistItems.symbol, symbol)))
      .returning();
    return row ?? null;
  }
}
