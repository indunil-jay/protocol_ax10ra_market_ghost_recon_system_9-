import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "@/server/db/schema";

/**
 * DATABASE_URL is required at runtime. In local dev set it in .env.local.
 * During drizzle-kit generate / migrate it reads from .env or the shell.
 */
function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error(
      "DATABASE_URL is not set. Copy .env.example to .env.local and fill in your database URL."
    );
  }
  return url;
}

/**
 * Singleton postgres connection.
 * In development Next.js hot-reloads modules, so we attach the connection
 * to `globalThis` to avoid exhausting the connection pool.
 */
declare global {
  // eslint-disable-next-line no-var
  var __pgConnection: postgres.Sql | undefined;
}

function getConnection(): postgres.Sql {
  if (process.env.NODE_ENV === "production") {
    return postgres(getDatabaseUrl(), {
      max: 10,
      idle_timeout: 20,
      connect_timeout: 10,
    });
  }

  // Development: reuse connection across hot-reloads
  if (!global.__pgConnection) {
    global.__pgConnection = postgres(getDatabaseUrl(), {
      max: 1,
    });
  }
  return global.__pgConnection;
}

/**
 * Main Drizzle instance — import this everywhere you need DB access.
 *
 * @example
 * import { db } from "@/lib/db";
 * const users = await db.query.users.findMany();
 */
export const db = drizzle(getConnection(), { schema });

export type Database = typeof db;
