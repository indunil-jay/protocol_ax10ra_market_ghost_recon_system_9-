import type { User } from "@/infrastructure/database/schema";
import { UserEntity } from "@/domain/auth/entities/user.entity";

export class UserMapper {
  static toDomain(raw: User): UserEntity {
    return new UserEntity(
      raw.id,
      raw.email ?? "",
      raw.name,
      raw.image,
      raw.passwordHash,
      raw.createdAt,
    );
  }
}
