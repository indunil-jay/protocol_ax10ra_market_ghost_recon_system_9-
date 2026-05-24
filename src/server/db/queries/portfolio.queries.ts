import { eq, and, desc } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  holdings,
  portfolioSnapshots,
  type Holding,
  type NewHolding,
  type NewPortfolioSnapshot,
  type PortfolioSnapshot,
} from "@/server/db/schema";

// ─────────────────────────────────────────────────────────────────────────────
// Mappers — NUMERIC columns come back as strings from postgres driver
// ─────────────────────────────────────────────────────────────────────────────

function mapHolding(raw: Holding) {
  return {
    ...raw,
    quantity: parseFloat(raw.quantity as unknown as string),
    averageBuyPrice: parseFloat(raw.averageBuyPrice as unknown as string),
  };
}

function mapSnapshot(raw: PortfolioSnapshot) {
  return {
    ...raw,
    totalValue: parseFloat(raw.totalValue as unknown as string),
    totalCostBasis: parseFloat(raw.totalCostBasis as unknown as string),
    totalPnl: parseFloat(raw.totalPnl as unknown as string),
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// Holdings
// ─────────────────────────────────────────────────────────────────────────────

export async function getHoldingsByUserId(userId: string) {
  const rows = await db
    .select()
    .from(holdings)
    .where(eq(holdings.userId, userId))
    .orderBy(desc(holdings.createdAt));

  return rows.map(mapHolding);
}

export async function getHoldingById(id: string, userId: string) {
  const [row] = await db
    .select()
    .from(holdings)
    .where(and(eq(holdings.id, id), eq(holdings.userId, userId)))
    .limit(1);

  return row ? mapHolding(row) : null;
}

export async function getHoldingByCoinId(userId: string, coinId: string) {
  const [row] = await db
    .select()
    .from(holdings)
    .where(and(eq(holdings.userId, userId), eq(holdings.coinId, coinId)))
    .limit(1);

  return row ? mapHolding(row) : null;
}

export async function createHolding(data: NewHolding) {
  const [row] = await db.insert(holdings).values(data).returning();
  return mapHolding(row!);
}

export async function updateHolding(
  id: string,
  userId: string,
  data: Partial<Pick<NewHolding, "quantity" | "averageBuyPrice" | "notes">>
) {
  const [row] = await db
    .update(holdings)
    .set({ ...data, updatedAt: new Date() })
    .where(and(eq(holdings.id, id), eq(holdings.userId, userId)))
    .returning();

  return row ? mapHolding(row) : null;
}

export async function deleteHolding(id: string, userId: string) {
  const [row] = await db
    .delete(holdings)
    .where(and(eq(holdings.id, id), eq(holdings.userId, userId)))
    .returning();

  return row ? mapHolding(row) : null;
}

// ─────────────────────────────────────────────────────────────────────────────
// Portfolio snapshots
// ─────────────────────────────────────────────────────────────────────────────

export async function createPortfolioSnapshot(data: NewPortfolioSnapshot) {
  const [row] = await db.insert(portfolioSnapshots).values(data).returning();
  return mapSnapshot(row!);
}

export async function getPortfolioSnapshots(
  userId: string,
  limit = 90 // last 90 snapshots (≈ 90 days at 1/day)
) {
  const rows = await db
    .select()
    .from(portfolioSnapshots)
    .where(eq(portfolioSnapshots.userId, userId))
    .orderBy(desc(portfolioSnapshots.snapshotAt))
    .limit(limit);

  return rows.map(mapSnapshot).reverse(); // oldest → newest for charting
}
