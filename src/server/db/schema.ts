import {
  pgTable,
  text,
  timestamp,
  integer,
  numeric,
  primaryKey,
  index,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import { relations, type InferSelectModel, type InferInsertModel } from "drizzle-orm";

// ─────────────────────────────────────────────────────────────────────────────
// NextAuth / Auth.js — required tables
// Column names match the @auth/drizzle-adapter contract exactly.
// ─────────────────────────────────────────────────────────────────────────────

export const users = pgTable("user", {
  id: text("id")
    .primaryKey()
    .$defaultFn(() => crypto.randomUUID()),
  name: text("name"),
  email: text("email").unique(),
  emailVerified: timestamp("emailVerified", { mode: "date" }),
  image: text("image"),
  // Null for OAuth-only users; bcryptjs hash for credentials users
  passwordHash: text("password_hash"),
  createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
  updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
});

export const accounts = pgTable(
  "account",
  {
    userId: text("userId")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("providerAccountId").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (account) => [
    primaryKey({ columns: [account.provider, account.providerAccountId] }),
    index("account_userId_idx").on(account.userId),
  ]
);

export const sessions = pgTable(
  "session",
  {
    sessionToken: text("sessionToken").primaryKey(),
    userId: text("userId")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (session) => [index("session_userId_idx").on(session.userId)]
);

export const verificationTokens = pgTable(
  "verificationToken",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (vt) => [
    primaryKey({ columns: [vt.identifier, vt.token] }),
  ]
);

// ─────────────────────────────────────────────────────────────────────────────
// App tables
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Persisted watchlist items per user.
 * The in-memory/guest watchlist lives in Zustand; this table stores
 * the authenticated user's saved list.
 */
export const watchlistItems = pgTable(
  "watchlist_item",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    symbol: text("symbol").notNull(),    // e.g. "BTCUSDT"
    coinId: text("coin_id").notNull(),   // CoinGecko id e.g. "bitcoin"
    name: text("name").notNull(),
    imageUrl: text("image_url"),
    addedAt: timestamp("added_at", { mode: "date" }).defaultNow().notNull(),
  },
  (t) => [
    index("watchlist_user_idx").on(t.userId),
    uniqueIndex("watchlist_user_symbol_unique").on(t.userId, t.symbol),
  ]
);

/**
 * Portfolio holdings — one row per coin per user.
 * Financial values stored as PostgreSQL NUMERIC to avoid float precision loss.
 * Application layer receives strings and casts to number.
 */
export const holdings = pgTable(
  "holding",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    coinId: text("coin_id").notNull(),
    symbol: text("symbol").notNull(),
    name: text("name").notNull(),
    imageUrl: text("image_url"),
    // Stored as NUMERIC(24,8) — sufficient for any crypto precision
    quantity: numeric("quantity", { precision: 24, scale: 8 }).notNull(),
    averageBuyPrice: numeric("average_buy_price", {
      precision: 24,
      scale: 8,
    }).notNull(),
    notes: text("notes"),
    createdAt: timestamp("created_at", { mode: "date" }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { mode: "date" }).defaultNow().notNull(),
  },
  (t) => [
    index("holding_user_idx").on(t.userId),
    // One row per user per coin — use UPDATE to adjust quantity
    uniqueIndex("holding_user_coin_unique").on(t.userId, t.coinId),
  ]
);

/**
 * Daily portfolio value snapshots for PnL history charts.
 * Created by a cron job or on-demand when the user views the portfolio.
 */
export const portfolioSnapshots = pgTable(
  "portfolio_snapshot",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => crypto.randomUUID()),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    totalValue: numeric("total_value", { precision: 24, scale: 2 }).notNull(),
    totalCostBasis: numeric("total_cost_basis", {
      precision: 24,
      scale: 2,
    }).notNull(),
    totalPnl: numeric("total_pnl", { precision: 24, scale: 2 }).notNull(),
    snapshotAt: timestamp("snapshot_at", { mode: "date" })
      .defaultNow()
      .notNull(),
  },
  (t) => [
    index("snapshot_user_idx").on(t.userId),
    index("snapshot_user_date_idx").on(t.userId, t.snapshotAt),
  ]
);

// ─────────────────────────────────────────────────────────────────────────────
// Relations — enables db.query.users.findFirst({ with: { holdings: true } })
// ─────────────────────────────────────────────────────────────────────────────

export const usersRelations = relations(users, ({ many }) => ({
  accounts: many(accounts),
  sessions: many(sessions),
  watchlistItems: many(watchlistItems),
  holdings: many(holdings),
  portfolioSnapshots: many(portfolioSnapshots),
}));

export const accountsRelations = relations(accounts, ({ one }) => ({
  user: one(users, { fields: [accounts.userId], references: [users.id] }),
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, { fields: [sessions.userId], references: [users.id] }),
}));

export const watchlistItemsRelations = relations(watchlistItems, ({ one }) => ({
  user: one(users, {
    fields: [watchlistItems.userId],
    references: [users.id],
  }),
}));

export const holdingsRelations = relations(holdings, ({ one }) => ({
  user: one(users, { fields: [holdings.userId], references: [users.id] }),
}));

export const portfolioSnapshotsRelations = relations(
  portfolioSnapshots,
  ({ one }) => ({
    user: one(users, {
      fields: [portfolioSnapshots.userId],
      references: [users.id],
    }),
  })
);

// ─────────────────────────────────────────────────────────────────────────────
// Inferred types — used across the application layer
// ─────────────────────────────────────────────────────────────────────────────

export type User = InferSelectModel<typeof users>;
export type NewUser = InferInsertModel<typeof users>;

export type Account = InferSelectModel<typeof accounts>;
export type NewAccount = InferInsertModel<typeof accounts>;

export type Session = InferSelectModel<typeof sessions>;

export type WatchlistItem = InferSelectModel<typeof watchlistItems>;
export type NewWatchlistItem = InferInsertModel<typeof watchlistItems>;

export type Holding = InferSelectModel<typeof holdings>;
export type NewHolding = InferInsertModel<typeof holdings>;

export type PortfolioSnapshot = InferSelectModel<typeof portfolioSnapshots>;
export type NewPortfolioSnapshot = InferInsertModel<typeof portfolioSnapshots>;
