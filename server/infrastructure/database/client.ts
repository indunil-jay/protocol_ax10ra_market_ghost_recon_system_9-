import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "@/infrastructure/database/schema";

function getDatabaseUrl(): string {
  const url = process.env.DATABASE_URL;
  if (!url) {
    if (process.env.NEXT_PHASE === "phase-production-build") {
      return "postgresql://postgres:password@localhost:5432/dummy";
    }
    throw new Error("DATABASE_URL is not set. Copy .env.example to .env.local and fill in your database URL.");
  }
  return url;
}

declare global {
  // eslint-disable-next-line no-var
  var __pgConnection: postgres.Sql | undefined;
}

function getConnection(): postgres.Sql {
  if (process.env.NODE_ENV === "production") {
    return postgres(getDatabaseUrl(), { max: 10, idle_timeout: 20, connect_timeout: 10 });
  }
  if (!global.__pgConnection) {
    global.__pgConnection = postgres(getDatabaseUrl(), { max: 1 });
  }
  return global.__pgConnection;
}

export const db = drizzle(getConnection(), { schema });
export type Database = typeof db;
