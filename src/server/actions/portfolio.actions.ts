"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { z } from "zod";
import {
  createHolding,
  deleteHolding,
  getHoldingByCoinId,
  updateHolding,
} from "@/server/db/queries/portfolio.queries";
import { addHoldingSchema } from "@/utils/validators";

// ─── Action result type ───────────────────────────────────────────────────────

type ActionResult<T> =
  | { success: true; data: T }
  | { success: false; error: string };

// ─── Guard helper — ensures the user is authenticated ────────────────────────

async function requireUserId(): Promise<string> {
  const session = await getServerSession();
  if (!session?.user?.email) {
    throw new Error("Unauthenticated");
  }
  // next-auth v4 doesn't guarantee `id` on session.user by default;
  // we use email as a stable identifier and resolve the id in the query.
  // In Task 3 we'll extend the session to include the user id.
  return session.user.email;
}

// ─── Add holding ─────────────────────────────────────────────────────────────

export async function addHoldingAction(
  rawInput: z.input<typeof addHoldingSchema>
): Promise<ActionResult<{ id: string }>> {
  try {
    const userId = await requireUserId();
    const input = addHoldingSchema.parse(rawInput);

    // If the user already holds this coin, update quantity (weighted average)
    const existing = await getHoldingByCoinId(userId, input.coinId);

    if (existing) {
      const totalQty = existing.quantity + input.quantity;
      const weightedAvg =
        (existing.quantity * existing.averageBuyPrice +
          input.quantity * input.averageBuyPrice) /
        totalQty;

      const updated = await updateHolding(existing.id, userId, {
        quantity: String(totalQty),
        averageBuyPrice: String(weightedAvg),
      });

      revalidatePath("/portfolio");
      return { success: true, data: { id: updated!.id } };
    }

    const holding = await createHolding({
      userId,
      coinId: input.coinId,
      symbol: input.symbol,
      name: input.name,
      quantity: String(input.quantity),
      averageBuyPrice: String(input.averageBuyPrice),
      imageUrl: input.imageUrl,
    });

    revalidatePath("/portfolio");
    return { success: true, data: { id: holding.id } };
  } catch (err) {
    if (err instanceof z.ZodError) {
      return { success: false, error: err.issues[0]?.message ?? "Invalid input" };
    }
    if (err instanceof Error) {
      return { success: false, error: err.message };
    }
    return { success: false, error: "Unexpected error" };
  }
}

// ─── Remove holding ───────────────────────────────────────────────────────────

export async function removeHoldingAction(
  holdingId: string
): Promise<ActionResult<null>> {
  try {
    const userId = await requireUserId();
    await deleteHolding(holdingId, userId);
    revalidatePath("/portfolio");
    return { success: true, data: null };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Unexpected error",
    };
  }
}

// ─── Update holding ───────────────────────────────────────────────────────────

const updateHoldingSchema = z.object({
  holdingId: z.string().min(1),
  quantity: z.number().positive().optional(),
  averageBuyPrice: z.number().positive().optional(),
  notes: z.string().optional(),
});

export async function updateHoldingAction(
  rawInput: z.input<typeof updateHoldingSchema>
): Promise<ActionResult<null>> {
  try {
    const userId = await requireUserId();
    const { holdingId, quantity, averageBuyPrice, notes } =
      updateHoldingSchema.parse(rawInput);

    await updateHolding(holdingId, userId, {
      ...(quantity !== undefined && { quantity: String(quantity) }),
      ...(averageBuyPrice !== undefined && {
        averageBuyPrice: String(averageBuyPrice),
      }),
      ...(notes !== undefined && { notes }),
    });

    revalidatePath("/portfolio");
    return { success: true, data: null };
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
