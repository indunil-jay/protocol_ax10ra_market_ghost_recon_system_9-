import { eq } from "drizzle-orm";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import type * as schema from "@/server/db/schema";
import { users } from "@/server/db/schema";
import type {
  IUserRepository,
  CreateUserData,
} from "../../domain/interfaces/user-repository.interface";
import type { UserEntity } from "../../domain/entities/user.entity";
import { UserMapper } from "../mappers/user.mapper";

type DB = PostgresJsDatabase<typeof schema>;

export class DrizzleUserRepository implements IUserRepository {
  constructor(private readonly db: DB) {}

  async findByEmail(email: string): Promise<UserEntity | null> {
    const [row] = await this.db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);
    return row ? UserMapper.toDomain(row) : null;
  }

  async findById(id: string): Promise<UserEntity | null> {
    const [row] = await this.db
      .select()
      .from(users)
      .where(eq(users.id, id))
      .limit(1);
    return row ? UserMapper.toDomain(row) : null;
  }

  async create(data: CreateUserData): Promise<UserEntity> {
    const [row] = await this.db.insert(users).values(data).returning();
    return UserMapper.toDomain(row!);
  }
}
