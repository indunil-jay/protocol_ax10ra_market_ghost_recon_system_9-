"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import {
  addToWatchlist,
  removeFromWatchlist,
} from "@/server/db/queries/watchlist.queries";
import { symbolSchema } from "@/utils/validators";

type ActionResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

async function requireUserId(): Promise<string> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthenticated");
  return session.user.id;
}

const addToWatchlistSchema = z.object({
  symbol: symbolSchema,
  coinId: z.string().min(1),
  name: z.string().min(1),
  imageUrl: z.string().url().optional(),
});

export async function addToWatchlistAction(
  rawInput: z.input<typeof addToWatchlistSchema>
): Promise<ActionResult<{ id: string }>> {
  try {
    const userId = await requireUserId();
    const input = addToWatchlistSchema.parse(rawInput);

    const item = await addToWatchlist({
      userId,
      symbol: input.symbol,
      coinId: input.coinId,
      name: input.name,
      imageUrl: input.imageUrl,
    });

    revalidatePath("/");
    return { success: true, data: { id: item.id } };
  } catch (err) {
    if (err instanceof z.ZodError) {
      return { success: false, error: err.issues[0]?.message ?? "Invalid input" };
    }
    return {
      success: false,
      error: err instanceof Error ? err.message : "Unexpected error",
    };
  }
}

export async function removeFromWatchlistAction(
  symbol: string
): Promise<ActionResult<null>> {
  try {
    const userId = await requireUserId();
    const parsed = symbolSchema.parse(symbol);
    await removeFromWatchlist(userId, parsed);
    revalidatePath("/");
    return { success: true, data: null };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Unexpected error",
    };
  }
}
