import { eq, and } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  watchlistItems,
  type WatchlistItem,
  type NewWatchlistItem,
} from "@/server/db/schema";

export async function getWatchlistByUserId(
  userId: string
): Promise<WatchlistItem[]> {
  return db
    .select()
    .from(watchlistItems)
    .where(eq(watchlistItems.userId, userId))
    .orderBy(watchlistItems.addedAt);
}

export async function isInWatchlist(
  userId: string,
  symbol: string
): Promise<boolean> {
  const [row] = await db
    .select({ id: watchlistItems.id })
    .from(watchlistItems)
    .where(
      and(
        eq(watchlistItems.userId, userId),
        eq(watchlistItems.symbol, symbol)
      )
    )
    .limit(1);

  return Boolean(row);
}

export async function addToWatchlist(
  data: NewWatchlistItem
): Promise<WatchlistItem> {
  const [row] = await db
    .insert(watchlistItems)
    .values(data)
    .onConflictDoNothing() // idempotent — safe to call multiple times
    .returning();

  // If it already existed, fetch and return the existing row
  if (!row) {
    const [existing] = await db
      .select()
      .from(watchlistItems)
      .where(
        and(
          eq(watchlistItems.userId, data.userId),
          eq(watchlistItems.symbol, data.symbol)
        )
      )
      .limit(1);
    return existing!;
  }

  return row;
}

export async function removeFromWatchlist(
  userId: string,
  symbol: string
): Promise<WatchlistItem | null> {
  const [row] = await db
    .delete(watchlistItems)
    .where(
      and(
        eq(watchlistItems.userId, userId),
        eq(watchlistItems.symbol, symbol)
      )
    )
    .returning();

  return row ?? null;
}
