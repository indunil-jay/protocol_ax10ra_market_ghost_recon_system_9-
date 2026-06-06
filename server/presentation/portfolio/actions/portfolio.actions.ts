"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/infrastructure/auth/config";
import { container } from "@/infrastructure/di/container";
import { addHoldingSchema } from "@/application/shared/validators";

type ActionResult<T> = { success: true; data: T } | { success: false; error: string };

async function requireUserId(): Promise<string> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthenticated");
  return session.user.id;
}

export async function addHoldingAction(
  rawInput: z.input<typeof addHoldingSchema>
): Promise<ActionResult<{ id: string }>> {
  try {
    const userId = await requireUserId();
    const input = addHoldingSchema.parse(rawInput);
    const holding = await container.addHoldingUseCase.execute(userId, input);
    revalidatePath("/portfolio");
    return { success: true, data: { id: holding.id } };
  } catch (err) {
    if (err instanceof z.ZodError) return { success: false, error: err.issues[0]?.message ?? "Invalid input" };
    return { success: false, error: err instanceof Error ? err.message : "Unexpected error" };
  }
}

export async function removeHoldingAction(holdingId: string): Promise<ActionResult<null>> {
  try {
    const userId = await requireUserId();
    await container.removeHoldingUseCase.execute(holdingId, userId);
    revalidatePath("/portfolio");
    return { success: true, data: null };
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : "Unexpected error" };
  }
}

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
    const input = updateHoldingSchema.parse(rawInput);
    await container.updateHoldingUseCase.execute(userId, input);
    revalidatePath("/portfolio");
    return { success: true, data: null };
  } catch (err) {
    if (err instanceof z.ZodError) return { success: false, error: err.issues[0]?.message ?? "Invalid input" };
    return { success: false, error: err instanceof Error ? err.message : "Unexpected error" };
  }
}
