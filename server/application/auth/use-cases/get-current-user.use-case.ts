import type { IUserRepository } from "@/domain/auth/interfaces/user-repository.interface";
import type { AuthUserDto } from "@/application/auth/dtos/auth.dto";

export class GetCurrentUserUseCase {
  constructor(private readonly userRepo: IUserRepository) {}

  async execute(userId: string): Promise<AuthUserDto | null> {
    const user = await this.userRepo.findById(userId);
    if (!user) return null;
    return { id: user.id, email: user.email, name: user.name, image: user.image };
  }
}
