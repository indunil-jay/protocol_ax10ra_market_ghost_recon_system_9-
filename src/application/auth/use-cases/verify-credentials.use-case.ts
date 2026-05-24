import bcryptjs from "bcryptjs";
import type { IUserRepository } from "@/domain/auth/interfaces/user-repository.interface";
import { InvalidCredentialsError } from "@/domain/auth/errors/auth.errors";
import type { AuthUserDto } from "@/application/auth/dtos/auth.dto";

export class VerifyCredentialsUseCase {
  constructor(private readonly userRepo: IUserRepository) {}

  async execute(email: string, password: string): Promise<AuthUserDto> {
    const user = await this.userRepo.findByEmail(email);
    if (!user?.hasPassword()) throw new InvalidCredentialsError();

    const valid = await bcryptjs.compare(password, user.passwordHash!);
    if (!valid) throw new InvalidCredentialsError();

    return { id: user.id, email: user.email, name: user.name, image: user.image };
  }
}
