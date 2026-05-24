"use server";

/**
 * Auth server actions.
 * NextAuth sign-in/sign-out are handled via its own API route.
 * This file exposes any additional server-side auth helpers needed by the UI.
 */

import { getServerSession } from "next-auth";
import { db } from "@/lib/db";
import { users } from "@/server/db/schema";
import { eq } from "drizzle-orm";

export async function getCurrentUser() {
  const session = await getServerSession();
  if (!session?.user?.email) return null;

  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.email, session.user.email))
    .limit(1);

  return user ?? null;
}

export async function requireCurrentUser() {
  const user = await getCurrentUser();
  if (!user) throw new Error("Unauthenticated");
  return user;
}
