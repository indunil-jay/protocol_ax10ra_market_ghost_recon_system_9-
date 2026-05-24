import { eq } from "drizzle-orm";
import type { PostgresJsDatabase } from "drizzle-orm/postgres-js";
import type * as schema from "@/infrastructure/database/schema";
import { users } from "@/infrastructure/database/schema";
import type { IUserRepository, CreateUserData } from "@/domain/auth/interfaces/user-repository.interface";
import type { UserEntity } from "@/domain/auth/entities/user.entity";
import { UserMapper } from "@/infrastructure/auth/mappers/user.mapper";

type DB = PostgresJsDatabase<typeof schema>;

export class DrizzleUserRepository implements IUserRepository {
  constructor(private readonly db: DB) {}

  async findByEmail(email: string): Promise<UserEntity | null> {
    const [row] = await this.db.select().from(users).where(eq(users.email, email)).limit(1);
    return row ? UserMapper.toDomain(row) : null;
  }

  async findById(id: string): Promise<UserEntity | null> {
    const [row] = await this.db.select().from(users).where(eq(users.id, id)).limit(1);
    return row ? UserMapper.toDomain(row) : null;
  }

  async create(data: CreateUserData): Promise<UserEntity> {
    const [row] = await this.db.insert(users).values(data).returning();
    return UserMapper.toDomain(row!);
  }
}
