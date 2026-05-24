import { z } from "zod";
import { TIMEFRAMES } from "@/config/constants";

// ─── Reusable Zod schemas ─────────────────────────────────────────────────────

export const symbolSchema = z
  .string()
  .min(2)
  .max(20)
  .transform((s) => s.toUpperCase());

export const timeframeSchema = z.enum(
  TIMEFRAMES.map((t) => t.value) as [string, ...string[]]
);

export const candleLimitSchema = z.coerce
  .number()
  .int()
  .min(1)
  .max(1000)
  .default(500);

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});

export const addHoldingSchema = z.object({
  coinId: z.string().min(1),
  symbol: z.string().min(1),
  name: z.string().min(1),
  quantity: z.number().positive(),
  averageBuyPrice: z.number().positive(),
  imageUrl: z.string().url().optional(),
});

// ─── Guards ───────────────────────────────────────────────────────────────────

export function isValidSymbol(symbol: string): boolean {
  return /^[A-Z0-9]{2,20}$/.test(symbol.toUpperCase());
}
