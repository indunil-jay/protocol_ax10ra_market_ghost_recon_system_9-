import type { User } from "@/server/db/schema";
import { UserEntity } from "../../domain/entities/user.entity";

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
