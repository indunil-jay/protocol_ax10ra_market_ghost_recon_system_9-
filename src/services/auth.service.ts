import bcryptjs from "bcryptjs";
import { getUserByEmail, createUser } from "@/repositories/user.repository";

const SALT_ROUNDS = 12;

export type RegisterPayload = {
  name: string;
  email: string;
  password: string;
};

export type ServiceResult<T = null> =
  | { success: true; data: T }
  | { success: false; error: string; field?: string };

export async function registerUser(
  payload: RegisterPayload
): Promise<ServiceResult<{ userId: string }>> {
  const existing = await getUserByEmail(payload.email);
  if (existing) {
    return {
      success: false,
      error: "An account with this email already exists.",
      field: "email",
    };
  }

  const passwordHash = await bcryptjs.hash(payload.password, SALT_ROUNDS);
  const user = await createUser({
    name: payload.name,
    email: payload.email,
    passwordHash,
  });

  return { success: true, data: { userId: user.id } };
}

export async function verifyPassword(
  plaintext: string,
  hash: string
): Promise<boolean> {
  return bcryptjs.compare(plaintext, hash);
}
