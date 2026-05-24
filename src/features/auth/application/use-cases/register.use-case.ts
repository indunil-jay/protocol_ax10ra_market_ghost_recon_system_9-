import bcryptjs from "bcryptjs";
import type { IUserRepository } from "../../domain/interfaces/user-repository.interface";
import { EmailAlreadyExistsError } from "../../domain/errors/auth.errors";
import type { RegisterDto, AuthUserDto } from "../dtos/auth.dto";

const SALT_ROUNDS = 12;

export class RegisterUseCase {
  constructor(private readonly userRepo: IUserRepository) {}

  async execute(dto: RegisterDto): Promise<AuthUserDto> {
    const existing = await this.userRepo.findByEmail(dto.email);
    if (existing) throw new EmailAlreadyExistsError();

    const passwordHash = await bcryptjs.hash(dto.password, SALT_ROUNDS);

    const user = await this.userRepo.create({
      name: dto.name,
      email: dto.email,
      passwordHash,
    });

    return { id: user.id, email: user.email, name: user.name, image: user.image };
  }
}
