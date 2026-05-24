"use server";

import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { z } from "zod";
import bcryptjs from "bcryptjs";
import { authOptions } from "@/lib/auth";
import {
  getUserByEmail,
  createUser,
  getUserById,
} from "@/server/db/queries/users.queries";

const SALT_ROUNDS = 12;

// ─── Shared helpers ───────────────────────────────────────────────────────────

export async function getSession() {
  return getServerSession(authOptions);
}

export async function getCurrentUser() {
  const session = await getSession();
  if (!session?.user?.id) return null;
  return getUserById(session.user.id);
}

export async function requireCurrentUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

// ─── Registration ─────────────────────────────────────────────────────────────

const registerSchema = z
  .object({
    name: z.string().min(2, "Name must be at least 2 characters"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type RegisterInput = z.input<typeof registerSchema>;
type ActionResult<T = null> =
  | { success: true; data: T }
  | { success: false; error: string; field?: string };

export async function registerAction(
  rawInput: RegisterInput
): Promise<ActionResult<{ userId: string }>> {
  try {
    const input = registerSchema.parse(rawInput);

    // Reject duplicate emails
    const existing = await getUserByEmail(input.email);
    if (existing) {
      return {
        success: false,
        error: "An account with this email already exists.",
        field: "email",
      };
    }

    const passwordHash = await bcryptjs.hash(input.password, SALT_ROUNDS);

    const user = await createUser({
      name: input.name,
      email: input.email,
      passwordHash,
    });

    return { success: true, data: { userId: user.id } };
  } catch (err) {
    if (err instanceof z.ZodError) {
      const first = err.issues[0];
      return {
        success: false,
        error: first?.message ?? "Invalid input",
        field: first?.path[0]?.toString(),
      };
    }
    return {
      success: false,
      error: err instanceof Error ? err.message : "Unexpected error",
    };
  }
}

